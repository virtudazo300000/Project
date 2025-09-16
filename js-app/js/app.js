// Main application script
import { Welcome } from './components/Welcome.js';
import { Home } from './components/Home.js';
import { About } from './components/About.js';
import { Contact } from './components/Contact.js';
import { Students } from './components/Students.js';

class App {
    constructor() {
        // Initialize components
        this.components = {
            welcome: Welcome(),
            home: Home(),
            about: About(),
            contact: Contact(),
            students: Students(),
            notFound: `
                <div style="min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 2rem;">
                    <h1 style="font-size: 6rem; font-weight: 800; color: #e2e8f0; margin: 0; line-height: 1;">404</h1>
                    <h2 style="font-size: 1.875rem; font-weight: 700; color: #2d3748; margin: 1rem 0 0.5rem;">Page not found</h2>
                    <p style="color: #4a5568; margin-bottom: 2rem; max-width: 32rem;">
                        Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                    </p>
                    <a href="/" data-route 
                       style="display: inline-block; background: #4CAF50; color: white; font-weight: 600; padding: 0.75rem 1.5rem; border-radius: 8px; text-decoration: none; transition: all 0.3s;"
                       onmouseover="this.style.backgroundColor='#3d8b40'; this.style.transform='translateY(-2px)'"
                       onmouseout="this.style.backgroundColor='#4CAF50'; this.style.transform='translateY(0)'">
                        Go back home
                    </a>
                </div>
            `
        };
        
        // Navigation items
        this.navItems = [
            { path: '/', name: 'Home' },
            { path: '/about', name: 'About' },
            { path: '/contact', name: 'Contact' },
            { path: '/students', name: 'Students' }
        ];
        
        // Current page state
        this.currentPage = 'welcome';

        // Page routes
        this.pages = {
            '/': 'welcome',
            '/home': 'home',
            '/about': 'about',
            '/contact': 'contact',
            '/students': 'students',
            '404': 'notFound'
        };
        
        // Page titles
        this.titles = {
            'welcome': 'Welcome',
            'home': 'Home',
            'about': 'About Us',
            'contact': 'Contact Us',
            'students': 'Students',
            'notFound': 'Page Not Found'
        };

        // Initialize the app
        this.init();
    }
    
    /**
     * Initialize the application
     */
    init() {
        this.setupEventListeners();
        this.router();
        this.updateAuthUI();
    }
    
    /**
     * Set up event listeners
     */
    setupEventListeners() {
        // Handle popstate (back/forward navigation)
        window.addEventListener('popstate', () => this.router());
        
        // Handle clicks on links with data-route attribute
        document.addEventListener('click', (e) => {
            const link = e.target.closest('[data-route]');
            if (!link) return;
            
            e.preventDefault();
            const path = link.getAttribute('href');
            this.navigateTo(path);
        });
        
        // Handle form submissions
        document.addEventListener('submit', (e) => {
            const form = e.target.closest('form');
            if (!form) return;
            
            e.preventDefault();
            
            // Handle contact form submission
            if (form.id === 'contactForm') {
                // In a real app, you would submit the form data here
                console.log('Contact form submitted');
                // Show success message
                const successMessage = document.getElementById('formSuccess');
                if (successMessage) {
                    form.style.display = 'none';
                    successMessage.style.display = 'block';
                    form.reset();
                }
            }
        });
    }
    
    /**
     * Router function to handle client-side navigation
     */
    router() {
        const path = window.location.pathname;
        this.renderPage(path);
    }
    
    /**
     * Navigate to a new page
     */
    navigateTo(path) {
        window.history.pushState({}, '', path);
        this.router();
    }
    
    /**
     * Render the header
     */
    renderHeader(activePage = '') {
        return `
            <header style="background: white; box-shadow: 0 2px 4px rgba(0,0,0,0.1); position: sticky; top: 0; z-index: 100;">
                <div style="max-width: 1200px; margin: 0 auto; padding: 0 20px; height: 70px; display: flex; justify-content: space-between; align-items: center;">
                    <a href="/" data-route style="text-decoration: none;">
                        <h1 style="margin: 0; color: #4CAF50; font-size: 1.5rem;">MyApp</h1>
                    </a>
                    
                    <nav>
                        <ul style="display: flex; list-style: none; margin: 0; padding: 0; gap: 20px;">
                            ${this.navItems.map(item => `
                                    <li>
                                        <a href="${item.path}" 
                                           data-route 
                                           style="
                                               text-decoration: none; 
                                               color: ${activePage === item.path ? '#4CAF50' : '#333'}; 
                                               font-weight: 500;
                                               padding: 8px 12px;
                                               border-radius: 4px;
                                               transition: all 0.2s;
                                           "
                                           onmouseover="this.style.backgroundColor='#f5f5f5'"
                                           onmouseout="this.style.backgroundColor='transparent'">
                                            ${item.name}
                                        </a>
                                    </li>
                                `).join('')}
                        </ul>
                    </nav>
                    
                    <!-- Removed login/register buttons -->
                </div>
            </header>
        `;
    }
    
    /**
     * Render the current page
     */
    render() {
        const app = document.getElementById('app');
        if (!app) return;
        
        const path = window.location.pathname;
        const page = this.pages[path] || 'notFound';
        
        document.title = this.getPageTitle(path);
        
        app.innerHTML = `
            ${this.renderHeader(path)}
            <main style="min-height: calc(100vh - 200px); padding: 20px 0;">
                ${this.components[page] || this.components.notFound}
            </main>
            <footer style="background: #f8f9fa; padding: 40px 0; margin-top: 60px;">
                <div style="max-width: 1200px; margin: 0 auto; padding: 0 20px;">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 40px; margin-bottom: 40px;">
                        <div>
                            <h3 style="color: #4CAF50; margin-bottom: 20px;">About Us</h3>
                            <p style="color: #666; line-height: 1.6;">
                                We are a team of passionate developers building amazing web applications with modern technologies.
                            </p>
                        </div>
                        <div>
                            <h3 style="color: #4CAF50; margin-bottom: 20px;">Quick Links</h3>
                            <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px;">
                                <li><a href="/about" data-route style="color: #666; text-decoration: none; transition: color 0.2s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#666'">About</a></li>
                                <li><a href="/contact" data-route style="color: #666; text-decoration: none; transition: color 0.2s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#666'">Contact</a></li>
                                <li><a href="/login" data-route style="color: #666; text-decoration: none; transition: color 0.2s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#666'">Login</a></li>
                                <li><a href="/register" data-route style="color: #666; text-decoration: none; transition: color 0.2s;" onmouseover="this.style.color='#4CAF50'" onmouseout="this.style.color='#666'">Register</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 style="color: #4CAF50; margin-bottom: 20px;">Contact Us</h3>
                            <address style="color: #666; font-style: normal; line-height: 1.6;">
                                <p style="margin: 0 0 10px;">123 Web Street</p>
                                <p style="margin: 0 0 10px;">San Francisco, CA 94107</p>
                                <p style="margin: 0 0 10px;">Email: info@example.com</p>
                                <p style="margin: 0;">Phone: (123) 456-7890</p>
                            </address>
                        </div>
                    </div>
                    <div style="border-top: 1px solid #e1e4e8; padding-top: 20px; text-align: center; color: #666;">
                        <p style="margin: 0;">
                            &copy; ${new Date().getFullYear()} MyApp. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        `;
        
        // Re-initialize any dynamic functionality
        this.setupEventListeners();
    }
    
    /**
     * Set up event listeners
     */
    setupEventListeners() {
        // Handle browser back/forward
        window.addEventListener('popstate', () => {
            this.renderPage(window.location.pathname);
        });
        
        // Handle navigation link clicks
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-route]')) {
                e.preventDefault();
                const path = e.target.getAttribute('href');
                this.navigateTo(path);
            }
        });
        
        // Handle form submissions
        document.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (e.target.id === 'contact-form') {
                const formData = new FormData(e.target);
                const formObject = {};
                formData.forEach((value, key) => {
                    formObject[key] = value;
                });
                
                console.log('Form submitted:', formObject);
                alert('Thank you for your message! We will get back to you soon.');
                e.target.reset();
            }
        });
    }
    
    navigateTo(path) {
        window.history.pushState({}, '', path);
        this.renderPage(path);
    }
    
    /**
     * Render a page by path
     */
    renderPage(path) {
        this.currentPage = this.pages[path] || 'notFound';
        const app = document.getElementById('app');
        const pageContent = this.components[this.currentPage] || this.components.notFound;
        
        // Update the DOM
        app.innerHTML = `
            ${this.renderHeader(path)}
            <main style="min-height: calc(100vh - 200px); padding: 20px 0;">
                ${pageContent}
            </main>
            <footer style="background: #f8f9fa; padding: 40px 0; margin-top: 60px;">
                <div style="max-width: 1200px; margin: 0 auto; padding: 0 20px; text-align: center; color: #666;">
                    <p>&copy; ${new Date().getFullYear()} MyApp. All rights reserved.</p>
                </div>
            </footer>
        `;
        
        // Update document title
        document.title = this.getPageTitle(path);
        
        // Scroll to top on page change
        window.scrollTo(0, 0);

        // Attach Students page handlers (if present on this page)
        this.attachStudentsHandlers();
    }
    
    /**
     * Get the page title for a given path
     */
    getPageTitle(path) {
        const pageKey = this.pages[path] || 'notFound';
        return `${this.titles[pageKey] || this.titles['notFound']} | My App`;
    }

    /**
     * Attach event handlers for the Students page
     */
    attachStudentsHandlers() {
        const btn = document.getElementById('loadStudentsBtn');
        if (!btn) return; // Not on the Students page

        const tbody = document.getElementById('studentsTableBody');
        const info = document.getElementById('studentsInfo');

        btn.onclick = async () => {
            if (tbody) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="6" style="padding: 16px; text-align: center; color: #6b7280;">Loading...</td>
                    </tr>
                `;
            }

            try {
                const res = await fetch('/api/students', {
                    headers: { 'Accept': 'application/json' }
                });

                if (!res.ok) {
                    throw new Error(`Request failed with status ${res.status}`);
                }

                const data = await res.json();

                if (!Array.isArray(data)) {
                    throw new Error('Unexpected response format');
                }

                if (info) {
                    info.style.display = 'block';
                    info.style.background = '#e6f7ed';
                    info.style.color = '#166534';
                    info.textContent = `Loaded ${data.length} student(s).`;
                }

                if (tbody) {
                    if (data.length === 0) {
                        tbody.innerHTML = `
                            <tr>
                                <td colspan="6" style="padding: 16px; text-align: center; color: #6b7280;">No students found.</td>
                            </tr>
                        `;
                    } else {
                        tbody.innerHTML = data.map((s, idx) => `
                            <tr>
                                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${idx + 1}</td>
                                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${s.student_id ?? ''}</td>
                                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${s.first_name ?? ''}</td>
                                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${s.last_name ?? ''}</td>
                                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${s.middle_name ?? ''}</td>
                                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${s.created_at ? new Date(s.created_at).toLocaleString() : ''}</td>
                            </tr>
                        `).join('');
                    }
                }
            } catch (err) {
                if (tbody) {
                    tbody.innerHTML = `
                        <tr>
                            <td colspan="6" style="padding: 16px; text-align: center; color: #b91c1c;">Failed to load students: ${err.message}</td>
                        </tr>
                    `;
                }
                if (info) {
                    info.style.display = 'block';
                    info.style.background = '#fee2e2';
                    info.style.color = '#991b1b';
                    info.textContent = 'There was a problem fetching students.';
                }
            }
        };
    }
}

// Initialize the application
const app = new App();
