// Simple client-side router
class Router {
    constructor(routes) {
        this.routes = routes || [];
        this.rootElement = document.getElementById('app');
        this.init();
    }

    init() {
        // Handle back/forward browser buttons
        window.addEventListener('popstate', (e) => {
            this.loadPage(window.location.pathname, false);
        });

        // Handle initial load
        this.loadPage(window.location.pathname);

        // Handle navigation link clicks
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-route]')) {
                e.preventDefault();
                const path = e.target.getAttribute('href');
                this.navigateTo(path);
            }
        });
    }

    async loadPage(path, pushState = true) {
        // Default to home if path is empty or just a slash
        if (path === '/' || path === '') {
            path = '/home';
        }

        // Find the matching route
        const route = this.routes.find(r => r.path === path) || this.routes.find(r => r.path === '/404');
        
        if (route) {
            // Update browser history
            if (pushState) {
                window.history.pushState({}, '', path);
            }
            
            // Load the page content
            try {
                const response = await fetch(`pages${path}.html`);
                if (!response.ok) throw new Error('Page not found');
                const html = await response.text();
                this.rootElement.innerHTML = html;
                
                // If the route has a script, load it
                if (route.script) {
                    const script = document.createElement('script');
                    script.src = `js/pages${route.script}.js`;
                    document.body.appendChild(script);
                }
            } catch (error) {
                // If page not found, load 404
                if (path !== '/404') {
                    this.loadPage('/404');
                }
            }
        }
    }

    navigateTo(path) {
        this.loadPage(path);
    }
}

// Initialize the router with our routes
const router = new Router([
    { path: '/', redirect: '/home' },
    { path: '/home', script: '/home' },
    { path: '/about', script: '/about' },
    { path: '/contact', script: '/contact' },
    { path: '/404' } // 404 page
]);
