// Preloaded files displayed in the Notepad++ workspace.

window.WDD_FILES = [
  {
    id: 'registration-form',
    name: 'Registration Form',
    language: 'Hyper Text Markup Language file',
    code: `<!-- ==================== 1. registration.html ==================== -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Library</title>
</head>
<body>
    <header>
        <h1>Registration Form</h1>
    </header>
    <hr>

     <form action="#" method="post">
        <label for="fullname">Full Name:</label>
        <input type="text" id="fullname" name="fullname" placeholder="Enter your full name" required>
        <br><br>

        <label for="email">Email Address:</label>
        <input type="email" id="email" name="email" placeholder="example@email.com" required>
        <br><br>
        <label for="password">Password:</label>
        <input type="password" id="password" name="password" minlength="6" required>
        <br><br>

        <label for="phone">Phone Number:</label>
        <input type="tel" id="phone" name="phone" pattern="[0-9]{10}" placeholder="10-digit number" required>
        <br><br>
        <label for="dob">Date of Birth:</label>
        <input type="date" id="dob" name="dob" required>
        <br><br>
        <label>Gender:</label>
        <input type="radio" id="male" name="gender" value="Male">
        <label for="male">Male</label>
        <input type="radio" id="female" name="gender" value="Female">
        <label for="female">Female</label>
        <input type="radio" id="other" name="gender" value="Other">
        <label for="other">Other</label>
        <br><br>
        <label for="course">Course:</label>
        <select id="course" name="course" required>
            <option value="">--Select Course--</option>
            <option>BCA</option>
            <option>B.Tech</option>
            <option>B.Sc</option>
            <option>MCA</option>
            <option>M.Tech</option>
        </select>
        <br><br>
        <label>Skills:</label>
        <input type="checkbox" id="html" name="skills" value="HTML">
        <label for="html">HTML</label>
        <input type="checkbox" id="css" name="skills" value="CSS">
        <label for="css">CSS</label>
        <input type="checkbox" id="js" name="skills" value="JavaScript">
        <label for="js">JavaScript</label>
        <input type="checkbox" id="python" name="skills" value="Python">
        <label for="python">Python</label>
        <br><br>

        <label for="address">Address:</label>
        <textarea id="address" name="address" rows="4" cols="40" placeholder="Enter your address"></textarea>
        <br><br>
        <label for="photo">Upload Photo:</label>
        <input type="file" id="photo" name="photo" accept="image/*">
        <br><br>
        <label for="website">Personal Website:</label>
        <input type="url" id="website" name="website" placeholder="https://example.com">
        <br><br>
        <label for="favcolor">Favourite Color:</label>
        <input type="color" id="favcolor" name="favcolor">
        <br><br>
        <label for="admission">Admission Month:</label>
        <input type="month" id="admission" name="admission">
        <br><br>
        <label for="studytime">Preferred Study Time</label>
        <input type="time" id="studytime" name="studytime">
        <br><br>
        <input type="checkbox" id="agree" required>
        <label for="agree">I agree to the Terms and Conditions</label>
        <br><br>
        <input type="submit" value="Register">
        <input type="reset" value="Clear Form">
    </form>
    
    <hr>
    <footer>
        <p>&copy; 2026 Student Portal. All rights reserved.</p>
    </footer>
</body>
</html>


/* ==================== 2. registration.js ==================== */
let form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let fullName = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let masked = "";
    for (let i = 0; i < password.length; i++) {
        masked = masked + "*";
    }

    document.getElementById("result").textContent =
        "Full Name: " + fullName + " | Email: " + email + " | Password: " + masked;
});`
  },
  {
    id: 'random-number-generator',
    name: 'Random Number Guesser',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html>
<head>
  <title>Number Guessing Game</title>
</head>
<body>
  <h2>Guess a Number (1 to 10)</h2>
  <input type="number" id="guess">
  <button onclick="check()">Check</button>
  <p id="result"></p>

  <script>
    let num = Math.floor(Math.random() * 10) + 1;

    function check() {
      let g = Number(document.getElementById("guess").value);
      let res = document.getElementById("result");

      if (g > num) {
        res.innerText = "Too High";
      } else if (g < num) {
        res.innerText = "Too Low";
      } else {
        res.innerText = "Correct!";
      }
    }
  </script>
</body>
</html>`
  },
  {
    id: 'calculate-grade',
    name: 'Calculate Grade',
    language: 'Hyper Text Markup Language file',
    code: `<!-- ==================== 1. calculator.html ==================== -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculate Your Grades</title>
    <style>
        body {
            text-align: center;
            font-family: Arial, sans-serif;
        }
        table {
            margin: 0 auto;
            border-collapse: collapse;
        }
        th, td {
            border: 1px solid black;
            padding: 10px;
        }
    </style>
</head>
<body>
    <h1>Calculate Your Grades</h1>
    <p>Enter your marks for all 6 subjects</p>

    <form id="grade-form">
        <table>
            <tr>
                <th>Subject Name</th>
                <th>Internal Marks</th>
                <th>External Marks</th>
            </tr>
            <tr>
                <td><input type="text" id="subject1" placeholder="Subject 1"></td>
                <td><input type="number" id="internal1" placeholder="Out of 50"></td>
                <td><input type="number" id="external1" placeholder="Out of 50"></td>
            </tr>
            <tr>
                <td><input type="text" id="subject2" placeholder="Subject 2"></td>
                <td><input type="number" id="internal2" placeholder="Out of 50"></td>
                <td><input type="number" id="external2" placeholder="Out of 50"></td>
            </tr>
            <tr>
                <td><input type="text" id="subject3" placeholder="Subject 3"></td>
                <td><input type="number" id="internal3" placeholder="Out of 50"></td>
                <td><input type="number" id="external3" placeholder="Out of 50"></td>
            </tr>
            <tr>
                <td><input type="text" id="subject4" placeholder="Subject 4"></td>
                <td><input type="number" id="internal4" placeholder="Out of 50"></td>
                <td><input type="number" id="external4" placeholder="Out of 50"></td>
            </tr>
            <tr>
                <td><input type="text" id="subject5" placeholder="Subject 5"></td>
                <td><input type="number" id="internal5" placeholder="Out of 50"></td>
                <td><input type="number" id="external5" placeholder="Out of 50"></td>
            </tr>
            <tr>
                <td><input type="text" id="subject6" placeholder="Subject 6"></td>
                <td><input type="number" id="internal6" placeholder="Out of 50"></td>
                <td><input type="number" id="external6" placeholder="Out of 50"></td>
            </tr>
        </table>
        <br>
        <button type="submit">Calculate Grades</button>
    </form>

    <h2>Final Result</h2>
    <p id="total"></p>
    <p id="percentage"></p>
    <p id="grade"></p>
    <br>
    <a href="index.html">Back to Grading Criteria</a>

    <script src="main.js"></script>
</body>
</html>


<!-- ==================== 2. index.html ==================== -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Grading System</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <a href="calculator.html">Calculate Marks</a>
    
    <div class="container">
        <img src="bg.jpg" alt="Grading Background">
        <div class="Grades">
            <h1>Grading Criteria</h1>
            <p>Calculate your overall grade for 6 subjects and know how your grades are calculated.</p>
        </div>
    </div>

    <table border="1" cellpadding="10" cellspacing="0" align="center" style="width: 80%; margin: 20px auto; border-collapse: collapse;">
        <tr style="background-color: blue; color: white;">
            <th>Percentage Range</th>
            <th>Letter Grade</th>
            <th>Grade Point</th>
            <th>Performance Level</th>
        </tr>
        <tr style="background-color: lightgreen;" align="center">
            <td>90 - 100%</td>
            <td>A+</td>
            <td>4.0</td>
            <td>Outstanding</td>
        </tr>
        <tr style="background-color: lightgreen;" align="center">
            <td>80 - 89%</td>
            <td>A</td>
            <td>3.6</td>
            <td>Excellent</td>
        </tr>
        <tr style="background-color: lightyellow;" align="center">
            <td>70 - 79%</td>
            <td>B</td>
            <td>3.0</td>
            <td>Very Good</td>
        </tr>
        <tr style="background-color: lightyellow;" align="center">
            <td>60 - 69%</td>
            <td>C</td>
            <td>2.0</td>
            <td>Good</td>
        </tr>
        <tr style="background-color: lightpink;" align="center">
            <td>50 - 59%</td>
            <td>D</td>
            <td>1.0</td>
            <td>Pass</td>
        </tr>
        <tr style="background-color: lightcoral;" align="center">
            <td>0 - 49%</td>
            <td>F</td>
            <td>0.0</td>
            <td>Fail</td>
        </tr>
    </table>

    <div style="width: 80%; margin: 20px auto;">
        <b>Important Note:</b>
        <ul>
            <li>Total Marks = Internal Marks + External Marks (out of 100).</li>
            <li>Grades are assigned based on the total percentage.</li>
            <li>You must score at least 50% to pass the course.</li>
            <li>Internal and external marks carry equal weightage in this system.</li>
            <li>This grading system is applicable for all courses.</li>
        </ul>
    </div>
</body>
</html>


/* ==================== 3. main.js ==================== */
let form = document.getElementById("grade-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let total = 0;

    for (let i = 1; i <= 6; i++) {

        let internal = Number(document.getElementById("internal" + i).value);
        let external = Number(document.getElementById("external" + i).value);

        total = total + internal + external;
    }

    let percentage = (total / 600) * 100;

    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    document.getElementById("total").textContent =
        "Total Marks: " + total + " / 600";

    document.getElementById("percentage").textContent =
        "Percentage: " + percentage.toFixed(2) + "%";

    document.getElementById("grade").textContent =
        "Final Grade: " + grade;
});


/* ==================== 4. style.css ==================== */
.container {
    position: relative;
    width: 100%;
}

.container img {
    width: 100%;
    height: 400px;
    display: block;
}

.Grades {
    position: absolute;
    top: 40%;
    width: 100%;
    text-align: center;
    color: white;
}

.Grades h1 {
    margin: 0;
    font-size: 40px;
    color: white;
}

.Grades p {
    margin-top: 10px;
    font-size: 18px;
}`
  },
  {
    id: 'numbercalculator-html',
    name: 'Number Calculator',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculator</title>
</head>
<body>
    <h2>Calculator</h2>
    <label>Number 1: </label>
    <input type="number" id="num1">
    <br><br>
    <label>Number 2: </label>
    <input type="number" id="num2">
    <br><br>
    <button onclick="addition()">+</button>
    <button onclick="subtraction()">-</button>
    <button onclick="multiplication()">x</button>
    <button onclick="division()">/</button>
    <p id="result"></p>

    <script>
        function addition() {
            let num1 = Number(document.getElementById("num1").value);
            let num2 = Number(document.getElementById("num2").value);
            let result = num1 + num2;

            document.getElementById("result").innerHTML = "The sum is: " + result;
        }

        function subtraction() {
            let num1 = Number(document.getElementById("num1").value);
            let num2 = Number(document.getElementById("num2").value);
            let result = num1 - num2;

            document.getElementById("result").innerHTML = "The difference is: " + result;
        }

        function multiplication() {
            let num1 = Number(document.getElementById("num1").value);
            let num2 = Number(document.getElementById("num2").value);
            let result = num1 * num2;

            document.getElementById("result").innerHTML = "The product is: " + result;
        }

        function division() {
            let num1 = Number(document.getElementById("num1").value);
            let num2 = Number(document.getElementById("num2").value);
            let result = num1 / num2;

            document.getElementById("result").innerHTML = "The quotient is: " + result;
        }
    </script>
</body>
</html>`
  }
];
