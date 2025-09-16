<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Home</title>
    <style>
        body {
            margin: 0;
            font-family: Arial, sans-serif;
            background-color: #f9f9f9;
            color: #333;
        }

        header {
            background-color: #4CAF50;
            padding: 15px 20px;
            color: white;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        header h1 {
            margin: 0;
            font-size: 1.5rem;
        }

        nav a {
            color: white;
            text-decoration: none;
            margin-left: 20px;
            font-weight: bold;
            transition: color 0.3s;
        }

        nav a:hover {
            color: #ffeb3b;
        }

        main {
            padding: 40px 20px;
            max-width: 800px;
            margin: auto;
            background-color: white;
            box-shadow: 0px 4px 10px rgba(0,0,0,0.1);
            border-radius: 8px;
            margin-top: 30px;
            text-align: center;
        }

        main h2 {
            color: #4CAF50;
        }

        main p {
            line-height: 1.6;
        }

        .btn {
            display: inline-block;
            margin-top: 20px;
            padding: 10px 20px;
            background-color: #4CAF50;
            color: white;
            text-decoration: none;
            border-radius: 5px;
            transition: background 0.3s;
        }

        .btn:hover {
            background-color: #45a049;
        }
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
        <h2>Welcome to the Homepage</h2>
        <p>Discover our services and learn more about what we offer. We are committed to providing top-notch solutions and excellent customer experience.</p>
        <a href="{{ route('about') }}" class="btn">Learn More About Us</a>
    </main>

</body>
</html>
