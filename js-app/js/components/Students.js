// Students Component
// Renders a button to load students and a table to display them

export const Students = () => `
    <div style="min-height: 100vh; background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%); padding: 2rem 1rem;">
        <section style="max-width: 1100px; margin: 0 auto; background: white; border-radius: 12px; padding: 2rem; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem;">
                <h1 style="font-size: 1.75rem; font-weight: 800; color: #2d3748; margin: 0;">Students</h1>
                <button id="loadStudentsBtn"
                        style="background: #4CAF50; color: white; font-weight: 600; padding: 0.6rem 1.25rem; border: none; border-radius: 8px; cursor: pointer; font-size: 0.95rem; transition: all 0.2s;"
                        onmouseover="this.style.backgroundColor='#3d8b40'; this.style.transform='translateY(-1px)'"
                        onmouseout="this.style.backgroundColor='#4CAF50'; this.style.transform='translateY(0)'">
                    Load Students
                </button>
            </div>

            <div id="studentsInfo" style="display:none; margin: 0.5rem 0 1rem; padding: 0.75rem 1rem; border-radius: 8px; background: #fff8e1; color: #7c5c13;"></div>

            <div style="overflow: auto;">
                <table style="width: 100%; border-collapse: collapse; min-width: 700px;">
                    <thead>
                        <tr style="background: #f3f4f6; text-align: left;">
                            <th style="padding: 12px; border-bottom: 1px solid #e5e7eb;">#</th>
                            <th style="padding: 12px; border-bottom: 1px solid #e5e7eb;">Student ID</th>
                            <th style="padding: 12px; border-bottom: 1px solid #e5e7eb;">First Name</th>
                            <th style="padding: 12px; border-bottom: 1px solid #e5e7eb;">Last Name</th>
                            <th style="padding: 12px; border-bottom: 1px solid #e5e7eb;">Middle Name</th>
                            <th style="padding: 12px; border-bottom: 1px solid #e5e7eb;">Created</th>
                        </tr>
                    </thead>
                    <tbody id="studentsTableBody">
                        <tr>
                            <td colspan="6" style="padding: 16px; text-align: center; color: #6b7280;">Click "Load Students" to fetch data.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </div>
`;

export default Students;
