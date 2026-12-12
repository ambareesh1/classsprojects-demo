'use strict';

let wordpressLinks;

function backendRoute(route) {
    const [path, query] = route.split('?');
    const section = path.split('/')[1];
    switch (section) {
        case 'shop':
        case 'cart':
        case 'checkout':
        case 'admin':
            return { key: section };
        case 'login':
            return { key: 'account' };
        case 'account':
            return { key: path.endsWith('/enquiries') ? 'requests' : (path.endsWith('/orders') ? 'orders' : 'account') };
        case 'order':
            return { key: 'orders' };
        case 'enquiry':
            return { key: 'enquiry', params: new URLSearchParams(query) };
        default:
            return null;
    }
}

async function getWordPressLinks() {
    if (!wordpressLinks) {
        const base = new URL(CLASSS_WORDPRESS_URL);
        const localHost = ['localhost', '127.0.0.1', '[::1]'].includes(base.hostname);
        if (base.protocol !== 'https:' && !(localHost && base.protocol === 'http:')) {
            throw new Error('WordPress requires an HTTPS URL.');
        }

        const endpoint = new URL(base.href);
        endpoint.pathname = endpoint.pathname.replace(/\/*$/, '/');
        endpoint.search = '';
        endpoint.hash = '';
        endpoint.searchParams.set('rest_route', '/classs/v1/storefront');

        const response = await fetch(endpoint, { signal: AbortSignal.timeout(8000) });
        if (!response.ok) throw new Error('WordPress storefront is unavailable.');

        const links = await response.json();
        wordpressLinks = Object.fromEntries(Object.entries(links).map(([key, value]) => {
            const url = typeof value === 'string' && value ? new URL(value, base) : null;
            return [key, url?.origin === base.origin ? url.href : null];
        }));
    }
    return wordpressLinks;
}

async function openBackend({ key, params }) {
    const requestedRoute = location.hash;
    const app = document.getElementById('app');
    app.className = '';
    if (!CLASSS_WORDPRESS_URL.trim()) {
        app.innerHTML = backendNotice('The online store and enquiry forms require a WordPress connection.');
        return;
    }

    app.innerHTML = backendNotice('Opening the WordPress page…');
    try {
        const links = await getWordPressLinks();
        if (location.hash !== requestedRoute) return;
        if (!links[key]) {
            app.innerHTML = backendNotice('This page is currently unavailable in WordPress.');
            return;
        }

        const destination = new URL(links[key]);
        for (const name of ['kind', 'context']) {
            const value = params?.get(name);
            if (value) destination.searchParams.set('classs_' + name, value);
        }
        location.replace(destination.href);
    } catch {
        if (location.hash === requestedRoute) {
            app.innerHTML = backendNotice('The WordPress connection is unavailable. Try again or return home.', true);
        }
    }
}

function backendNotice(message, retry = false) {
    return `<div class="container"><div class="panel" role="status">
        <p>${message}</p>
        <div class="button-row">
            ${retry ? '<button class="btn blue" onclick="render()">Try again</button>' : ''}
            <a class="btn outline" href="#/">Return home</a>
        </div>
    </div></div>`;
}
