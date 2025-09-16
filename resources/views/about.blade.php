<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About Us</title>
    <style>
        /* Reset some default styles */
        body {
            margin: 0;
            font-family: Arial, sans-serif;
            background-color: #f9f9f9;
            color: #333;
        }

        /* Header styling */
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

        /* Main content styling */
        main {
            padding: 40px 20px;
            max-width: 800px;
            margin: auto;
            background-color: white;
            box-shadow: 0px 4px 10px rgba(0,0,0,0.1);
            border-radius: 8px;
            margin-top: 30px;
        }

        main h2 {
            color: #4CAF50;
        }

        main p {
            line-height: 1.6;
        }
    </style>
</head>
<body>

    <!-- Header with navigation -->
    <header>
        <h1>My Laravel Project</h1>
        <nav>
            <a href="{{ route('home') }}">Home</a>
            <a href="{{ route('about') }}">About Us</a>
            <a href="{{ route('contact.form') }}">Contact</a>
            <a href="{{ route('students') }}">Students</a>
        </nav>
    </header>

    <!-- Main content -->
    <main>
        <h2>About Us</h2>
        <p>Welcome to our website! We are dedicated to providing the best service and ensuring customer satisfaction. Our team works hard to deliver quality and reliability in everything we do.</p>
        <p>Feel free to explore our site and reach out through our contact page if you have any questions or inquiries.</p>
    </main>

</body>
</html>
