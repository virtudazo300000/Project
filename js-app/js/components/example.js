/**
 * Example Component
 * A reusable example component that demonstrates component structure
 */

export function Example() {
    return `
        <section style="max-width: 1200px; margin: 0 auto; padding: 40px 20px;">
            <h2 style="color: #2d3748; margin-bottom: 20px; font-size: 2rem; text-align: center;">Example Component</h2>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; margin-top: 40px;">
                <!-- Feature 1 -->
                <div style="background: white; border-radius: 8px; padding: 30px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                    <div style="width: 60px; height: 60px; background: #4CAF50; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                    </div>
                    <h3 style="color: #2d3748; margin-bottom: 15px; font-size: 1.25rem; text-align: center;">Feature One</h3>
                    <p style="color: #4a5568; line-height: 1.6; text-align: center;">
                        This is an example feature card. You can customize this content as needed for your application.
                    </p>
                </div>
                
                <!-- Feature 2 -->
                <div style="background: white; border-radius: 8px; padding: 30px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                    <div style="width: 60px; height: 60px; background: #4CAF50; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                        </svg>
                    </div>
                    <h3 style="color: #2d3748; margin-bottom: 15px; font-size: 1.25rem; text-align: center;">Feature Two</h3>
                    <p style="color: #4a5568; line-height: 1.6; text-align: center;">
                        Another example feature card. This demonstrates how you can create reusable components.
                    </p>
                </div>
                
                <!-- Feature 3 -->
                <div style="background: white; border-radius: 8px; padding: 30px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                    <div style="width: 60px; height: 60px; background: #4CAF50; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                        </svg>
                    </div>
                    <h3 style="color: #2d3748; margin-bottom: 15px; font-size: 1.25rem; text-align: center;">Feature Three</h3>
                    <p style="color: #4a5568; line-height: 1.6; text-align: center;">
                        A third feature card to demonstrate the responsive grid layout.
                    </p>
                </div>
            </div>
            
            <div style="margin-top: 50px; text-align: center;">
                <h3 style="color: #2d3748; margin-bottom: 20px; font-size: 1.5rem;">How to Use This Component</h3>
                <div style="background: #f8f9fa; border-radius: 8px; padding: 20px; max-width: 800px; margin: 0 auto; text-align: left;">
                    <pre style="background: #2d3748; color: #e2e8f0; padding: 15px; border-radius: 4px; overflow-x: auto;">
<code>// Import the component
import { Example } from './components/example.js';

// Use it in your app
document.getElementById('app').innerHTML = `
    ${Header()}
    <main>
        ${Example()}
    </main>
    ${Footer()}
`;</code>
                    </pre>
                </div>
            </div>
        </section>
    `;
}

// This is a default export in case you want to import with a different name
export default Example;
