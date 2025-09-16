<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Students</title>
    <style>
        body { margin: 0; font-family: Arial, sans-serif; background-color: #f9f9f9; color: #333; }
        header { background-color: #4CAF50; padding: 15px 20px; color: white; display: flex; justify-content: space-between; align-items: center; }
        header h1 { margin: 0; font-size: 1.5rem; }
        nav a { color: white; text-decoration: none; margin-left: 20px; font-weight: bold; transition: color 0.3s; }
        nav a:hover { color: #ffeb3b; }
        main { padding: 40px 20px; max-width: 1000px; margin: auto; background-color: white; box-shadow: 0px 4px 10px rgba(0,0,0,0.1); border-radius: 8px; margin-top: 30px; }
        .btn { display: inline-block; padding: 10px 20px; background-color: #4CAF50; color: white; border-radius: 6px; text-decoration: none; border: none; cursor: pointer; }
        .btn:hover { background-color: #45a049; }
        .info { display:none; margin: 10px 0; padding: 10px; border-radius: 6px; }
        table { width: 100%; border-collapse: collapse; min-width: 700px; }
        th, td { padding: 10px; border-bottom: 1px solid #e5e7eb; text-align: left; }
        thead tr { background: #f3f4f6; }
        .error { color: #b91c1c; text-align: center; }
    </style>
</head>
<body>

<header>
    <h1>My Laravel Project</h1>
    <nav>
        <a href="{{ route('home') }}">Home</a>
        <a href="{{ route('about') }}">About Us</a>
        <a href="{{ route('contact.form') }}">Contact</a>
        <a href="{{ route('students') }}">Students</a>
    </nav>
</header>

<main>
    <h2 style="color:#4CAF50;">Students</h2>
    <p>Click the button below to load students from the API.</p>
    <button id="loadStudentsBtn" class="btn">Load Students</button>
    <div id="studentsInfo" class="info"></div>

    <div style="overflow:auto; margin-top: 15px;">
        <table>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Student ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Middle Name</th>
                    <th>Created</th>
                </tr>
            </thead>
            <tbody id="studentsTableBody">
                <tr>
                    <td colspan="6" style="padding:12px; text-align:center; color:#6b7280;">Click "Load Students" to fetch data.</td>
                </tr>
            </tbody>
        </table>
    </div>
</main>

<script>
(document.addEventListener('DOMContentLoaded', function () {
    const btn = document.getElementById('loadStudentsBtn');
    const tbody = document.getElementById('studentsTableBody');
    const info = document.getElementById('studentsInfo');
    if (!btn || !tbody) return;

    btn.addEventListener('click', async () => {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="padding:12px; text-align:center; color:#6b7280;">Loading...</td>
            </tr>
        `;
        try {
            const res = await fetch('/api/students', { headers: { 'Accept': 'application/json' } });
            if (!res.ok) throw new Error('Request failed with status ' + res.status);
            const data = await res.json();
            if (!Array.isArray(data)) throw new Error('Unexpected response format');

            if (info) {
                info.style.display = 'block';
                info.style.background = '#e6f7ed';
                info.style.color = '#166534';
                info.textContent = `Loaded ${data.length} student(s).`;
            }

            if (data.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="6" style="padding:12px; text-align:center; color:#6b7280;">No students found.</td>
                    </tr>
                `;
            } else {
                tbody.innerHTML = data.map((s, idx) => `
                    <tr>
                        <td>${idx + 1}</td>
                        <td>${s.student_id ?? ''}</td>
                        <td>${s.first_name ?? ''}</td>
                        <td>${s.last_name ?? ''}</td>
                        <td>${s.middle_name ?? ''}</td>
                        <td>${s.created_at ? new Date(s.created_at).toLocaleString() : ''}</td>
                    </tr>
                `).join('');
            }
        } catch (err) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" class="error">Failed to load students: ${err.message}</td>
                </tr>
            `;
            if (info) {
                info.style.display = 'block';
                info.style.background = '#fee2e2';
                info.style.color = '#991b1b';
                info.textContent = 'There was a problem fetching students.';
            }
        }
    });
}));
</script>

</body>
</html>
