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
  },
  {
    id: 'college-webpage',
    name: 'College Webpage',
    language: 'Hyper Text Markup Language file',
    code: `<!-- ==================== 1. index.html ==================== -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Information Portal</title>
    <link rel="stylesheet" href="style.css">
    <style>
        .highlight {
            background-color: lightyellow;
            padding: 10px;
            border: 1px dashed black;
        }
    </style>
</head>
<body>
    <header>
        <h1>Student Information Portal</h1>
        <p style="color: lightyellow; font-size: 16px;">B.Tech Computer Engineering - Semester 3</p>
    </header>

    <nav>
        <a href="#about">About</a>
        <a href="#courses">Courses</a>
        <a href="#media">Media</a>
    </nav>

    <section id="about">
        <h2>About Department</h2>
        <article class="box">
            <h3>Welcome Message</h3>
            <p>Welcome to the <b>Computer Engineering</b> portal. This page demonstrates <i>HTML5 semantic tags</i>, <u>text formatting</u>, and <mark>CSS Box Model</mark>.</p>
            <img src="campus.jpg" alt="College Campus" width="300" height="180">
        </article>

        <aside class="box">
            <h3>Notice Board</h3>
            <p class="highlight">Practical exams start next week. Carry your lab file and ID card.</p>
        </aside>
    </section>

    <hr>

    <section id="courses">
        <h2>Courses and Activities</h2>
        <article class="box">
            <h3>Core Subjects</h3>
            <ol>
                <li>Website Designing and Development</li>
                <li>Data Structures and Algorithms</li>
                <li>Python Programming</li>
                <li>Software Engineering</li>
            </ol>

            <h3>Student Clubs</h3>
            <ul>
                <li>Coding Club</li>
                <li>Robotics Society</li>
                <li>Design Committee</li>
            </ul>
        </article>
    </section>

    <hr>

    <section id="media">
        <h2>Campus Media</h2>
        <article class="box">
            <h3>College Anthem</h3>
            <audio controls>
                <source src="anthem.mp3" type="audio/mpeg">
            </audio>

            <h3>Campus Tour</h3>
            <video width="320" height="200" controls>
                <source src="campus.mp4" type="video/mp4">
            </video>
        </article>
    </section>

    <footer>
        <p>&copy; 2026 Student Information Portal. All rights reserved.</p>
    </footer>
</body>
</html>


/* ==================== 2. style.css ==================== */
body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
    background-color: whitesmoke;
    color: black;
}

header {
    background-color: navy;
    color: white;
    text-align: center;
    padding: 20px;
}

nav {
    background-color: darkblue;
    text-align: center;
    padding: 10px;
}

nav a {
    display: inline-block;
    color: white;
    text-decoration: none;
    padding: 8px 16px;
    margin: 0 5px;
    border: 1px solid white;
}

nav a:hover {
    background-color: white;
    color: navy;
}

section {
    width: 85%;
    margin: 20px auto;
}

h2 {
    color: navy;
    text-transform: uppercase;
    border-bottom: 2px solid navy;
}

.box {
    background-color: white;
    border: 2px solid gray;
    padding: 15px;
    margin: 15px 0;
}

aside {
    background-color: aliceblue;
    border-left: 5px solid navy;
}

footer {
    background-color: navy;
    color: white;
    text-align: center;
    padding: 12px;
    margin-top: 20px;
}`
  },
  {
    id: 'timetable',
    name: 'Timetable',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>College Timetable</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: whitesmoke;
            text-align: center;
            margin: 20px;
        }
        h1 {
            color: navy;
            text-transform: uppercase;
            letter-spacing: 2px;
        }
        table {
            width: 85%;
            margin: 20px auto;
            border-collapse: collapse;
            background-color: white;
        }
        th, td {
            border: 2px solid black;
            padding: 12px;
            text-align: center;
        }
        .title-row {
            background-color: navy;
            color: white;
            font-size: 20px;
            letter-spacing: 1px;
        }
        .header-row {
            background-color: lightsteelblue;
            font-weight: bold;
        }
        .day {
            background-color: aliceblue;
            font-weight: bold;
        }
        .lab {
            background-color: lightyellow;
            font-weight: bold;
            font-style: italic;
        }
        .lunch {
            background-color: lightcoral;
            color: white;
            font-weight: bold;
            letter-spacing: 3px;
        }
    </style>
</head>
<body>
    <h1>Department of Computer Engineering</h1>

    <table>
        <tr class="title-row">
            <th colspan="7">B.Tech Semester 3 - Weekly Timetable</th>
        </tr>
        <tr class="header-row">
            <th>Day</th>
            <th>9:00 - 10:00</th>
            <th>10:00 - 11:00</th>
            <th>11:00 - 12:00</th>
            <th>12:00 - 1:00</th>
            <th>1:00 - 2:00</th>
            <th>2:00 - 3:00</th>
        </tr>
        <tr>
            <td class="day">Monday</td>
            <td>DSA</td>
            <td>WDD</td>
            <td>PS</td>
            <td rowspan="5" class="lunch">L<br>U<br>N<br>C<br>H</td>
            <td colspan="2" class="lab">WDD Lab</td>
        </tr>
        <tr>
            <td class="day">Tuesday</td>
            <td>DCCA</td>
            <td>SE</td>
            <td>PPY</td>
            <td>DSA</td>
            <td>WDD</td>
        </tr>
        <tr>
            <td class="day">Wednesday</td>
            <td colspan="2" class="lab">DSA Lab</td>
            <td>SE</td>
            <td>PS</td>
            <td>DCCA</td>
        </tr>
        <tr>
            <td class="day">Thursday</td>
            <td>PPY</td>
            <td>WDD</td>
            <td>DSA</td>
            <td colspan="2" class="lab">Python Lab</td>
        </tr>
        <tr>
            <td class="day">Friday</td>
            <td>SE</td>
            <td>PS</td>
            <td>DCCA</td>
            <td>PPY</td>
            <td>Seminar</td>
        </tr>
    </table>
</body>
</html>`
  },
  {
    id: 'array-and-loops',
    name: 'Array and Loops',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Arrays, Switch and Loops</title>
</head>
<body>
    <h2>JavaScript Arrays, Switch and Loops</h2>

    <p id="arrDisplay">Array: 78, 85, 92, 64, 88</p>

    <input type="number" id="num" placeholder="Enter a number">
    <button onclick="addNum()">Add (Push)</button>
    <button onclick="removeNum()">Remove (Pop)</button>
    <br><br>

    <label>Choose Operation:</label>
    <select id="choice">
        <option value="for">Sum using for loop</option>
        <option value="while">Maximum using while loop</option>
        <option value="dowhile">Reverse using do-while loop</option>
        <option value="forin">Index and Value using for/in loop</option>
    </select>
    <button onclick="runTask()">Run</button>

    <p id="output"></p>

    <script>
        let nums = [78, 85, 92, 64, 88];

        function showArray() {
            document.getElementById("arrDisplay").innerText = "Array: " + nums.join(", ");
        }

        function addNum() {
            let input = document.getElementById("num").value;
            if (input != "") {
                nums.push(Number(input));
                document.getElementById("num").value = "";
                showArray();
            }
        }

        function removeNum() {
            nums.pop();
            showArray();
        }

        function runTask() {
            let choice = document.getElementById("choice").value;
            let out = document.getElementById("output");

            if (nums.length == 0) {
                out.innerText = "Array is empty.";
                return;
            }

            let text = "";

            switch (choice) {
                case "for":
                    let sum = 0;
                    for (let i = 0; i < nums.length; i++) {
                        sum = sum + nums[i];
                    }
                    text = "Sum = " + sum;
                    break;

                case "while":
                    let max = nums[0];
                    let j = 1;
                    while (j < nums.length) {
                        if (nums[j] > max) {
                            max = nums[j];
                        }
                        j++;
                    }
                    text = "Maximum = " + max;
                    break;

                case "dowhile":
                    let k = nums.length - 1;
                    do {
                        text = text + nums[k] + " ";
                        k--;
                    } while (k >= 0);
                    text = "Reverse: " + text;
                    break;

                case "forin":
                    for (let index in nums) {
                        text = text + "[" + index + "]: " + nums[index] + " | ";
                    }
                    break;

                default:
                    text = "Invalid choice";
            }

            out.innerText = text;
        }
    </script>
</body>
</html>`
  },
  {
    id: 'to-do-list',
    name: 'To Do List',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DOM Manipulation and Events</title>
</head>
<body>
    <h2 id="title" onmouseover="hoverIn()" onmouseout="hoverOut()">Dynamic To-Do List</h2>

    <label>Background Theme:</label>
    <select id="theme" onchange="changeTheme()">
        <option value="white">White</option>
        <option value="lightyellow">Light Yellow</option>
        <option value="aliceblue">Alice Blue</option>
        <option value="honeydew">Light Green</option>
    </select>
    <br><br>

    <input type="text" id="taskInput" placeholder="Enter a task" onkeyup="livePreview()">
    <button onclick="addTask()">Add Task</button>
    <button onclick="clearTasks()">Clear All</button>

    <p id="preview"></p>

    <ul id="taskList"></ul>

    <script>
        function addTask() {
            let input = document.getElementById("taskInput");
            let taskText = input.value.trim();

            if (taskText == "") {
                alert("Please enter a task.");
                return;
            }

            let list = document.getElementById("taskList");
            let li = document.createElement("li");
            li.innerText = taskText + " ";

            let delBtn = document.createElement("button");
            delBtn.innerText = "Delete";
            delBtn.onclick = function () {
                list.removeChild(li);
            };

            li.appendChild(delBtn);
            list.appendChild(li);

            input.value = "";
            document.getElementById("preview").innerText = "";
        }

        function clearTasks() {
            document.getElementById("taskList").innerHTML = "";
        }

        function livePreview() {
            let text = document.getElementById("taskInput").value;
            document.getElementById("preview").innerText = "Typing: " + text;
        }

        function changeTheme() {
            let color = document.getElementById("theme").value;
            document.body.style.backgroundColor = color;
        }

        function hoverIn() {
            document.getElementById("title").style.color = "blue";
        }

        function hoverOut() {
            document.getElementById("title").style.color = "black";
        }
    </script>
</body>
</html>`
  },
  {
    id: 'prime-factorial-fibonacci-palindrome',
    name: 'Prime/Factorial/Fibonacci/Palindrome',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Basic JS Programs</title>
</head>
<body>
    <h2>Number Programs</h2>
    <input type="number" id="num" placeholder="Enter a number">
    <br><br>
    <button onclick="checkPrime()">Check Prime</button>
    <button onclick="findFactorial()">Factorial</button>
    <button onclick="findFibonacci()">Fibonacci</button>
    <p id="numResult"></p>

    <hr>

    <h2>Palindrome Checker</h2>
    <input type="text" id="word" placeholder="Enter word or number">
    <button onclick="checkPalindrome()">Check Palindrome</button>
    <p id="palResult"></p>

    <script>
        function checkPrime() {
            let val = document.getElementById("num").value;
            let out = document.getElementById("numResult");

            if (val == "") {
                out.innerText = "Please enter a number.";
                return;
            }

            let n = Number(val);
            if (n <= 1) {
                out.innerText = n + " is not a Prime number.";
                return;
            }

            let isPrime = true;
            for (let i = 2; i < n; i++) {
                if (n % i == 0) {
                    isPrime = false;
                    break;
                }
            }

            if (isPrime) {
                out.innerText = n + " is a Prime number.";
            } else {
                out.innerText = n + " is not a Prime number.";
            }
        }

        function findFactorial() {
            let val = document.getElementById("num").value;
            let out = document.getElementById("numResult");

            if (val == "" || Number(val) < 0) {
                out.innerText = "Enter a non-negative number.";
                return;
            }

            let n = Number(val);
            let fact = 1;
            for (let i = 1; i <= n; i++) {
                fact = fact * i;
            }

            out.innerText = "Factorial of " + n + " = " + fact;
        }

        function findFibonacci() {
            let val = document.getElementById("num").value;
            let out = document.getElementById("numResult");

            if (val == "" || Number(val) <= 0) {
                out.innerText = "Enter a positive number of terms.";
                return;
            }

            let n = Number(val);
            let a = 0;
            let b = 1;
            let series = "";

            for (let i = 1; i <= n; i++) {
                series = series + a + " ";
                let next = a + b;
                a = b;
                b = next;
            }

            out.innerText = "Fibonacci Series: " + series;
        }

        function checkPalindrome() {
            let str = document.getElementById("word").value.trim().toLowerCase();
            let out = document.getElementById("palResult");

            if (str == "") {
                out.innerText = "Please enter a word or number.";
                return;
            }

            let rev = "";
            for (let i = str.length - 1; i >= 0; i--) {
                rev = rev + str[i];
            }

            if (str == rev) {
                out.innerText = str + " is a Palindrome.";
            } else {
                out.innerText = str + " is not a Palindrome.";
            }
        }
    </script>
</body>
</html>`
  },
  {
    id: 'timeout-callback',
    name: 'Timeout/Callback',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Asynchronous JavaScript</title>
</head>
<body>
    <h2>Asynchronous JavaScript Demo</h2>

    <button onclick="runTimeout()">1. Run setTimeout</button>
    <button onclick="runCallback()">2. Run Callback</button>
    <button onclick="runAsync()">3. Run Async / Await</button>

    <p id="status"></p>

    <script>
        function runTimeout() {
            let status = document.getElementById("status");
            status.innerText = "Waiting 2 seconds...";

            setTimeout(function () {
                status.innerText = "setTimeout finished after 2 seconds!";
            }, 2000);
        }

        function loadData(callback) {
            setTimeout(function () {
                callback("Student record loaded using Callback!");
            }, 1500);
        }

        function runCallback() {
            let status = document.getElementById("status");
            status.innerText = "Fetching with callback...";

            loadData(function (message) {
                status.innerText = message;
            });
        }

        function fetchPromise() {
            return new Promise(function (resolve) {
                setTimeout(function () {
                    resolve("Student record loaded using Promise and Async/Await!");
                }, 2000);
            });
        }

        async function runAsync() {
            let status = document.getElementById("status");
            status.innerText = "Fetching with async/await...";

            let result = await fetchPromise();
            status.innerText = result;
        }
    </script>
</body>
</html>`
  },
  {
    id: 'redirect-login',
    name: 'Redirect Login',
    language: 'Hyper Text Markup Language file',
    code: `<!-- ==================== 1. index.html ==================== -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Page</title>
</head>
<body>
    <h2>Student Login</h2>
    <form onsubmit="return checkLogin()">
        <label>Username:</label><br>
        <input type="text" id="username" placeholder="Enter username"><br><br>

        <label>Password:</label><br>
        <input type="password" id="password" placeholder="Enter password"><br><br>

        <button type="submit">Login</button>
    </form>
    <p id="error"></p>

    <script>
        function checkLogin() {
            let user = document.getElementById("username").value;
            let pass = document.getElementById("password").value;
            let err = document.getElementById("error");

            if (user == "admin" && pass == "1234") {
                window.location.href = "welcome.html";
                return false;
            } else {
                err.style.color = "red";
                err.innerText = "Invalid username or password.";
                return false;
            }
        }
    </script>
</body>
</html>


<!-- ==================== 2. login.html ==================== -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome</title>
</head>
<body>
    <h1>Login Successful!</h1>
    <p>Welcome to the Student Dashboard.</p>
    <a href="login.html">Logout</a>
</body>
</html>`
  },
  {
    id: 'background-color',
    name: 'Background Color',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Change Background Color</title>
</head>
<body>
    <h2>Change Background Color</h2>

    <button onclick="setColor('lightblue')">Blue</button>
    <button onclick="setColor('lightgreen')">Green</button>
    <button onclick="setColor('lightyellow')">Yellow</button>
    <button onclick="setColor('lightpink')">Pink</button>
    <button onclick="nextColor()">Change Color</button>
    <button onclick="setColor('white')">Reset</button>

    <p id="colorName">Current Color: white</p>

    <script>
        let colors = ["lightblue", "lightgreen", "lightyellow", "lightpink", "lavender", "peachpuff"];
        let i = 0;

        function setColor(color) {
            document.body.style.backgroundColor = color;
            document.getElementById("colorName").innerText = "Current Color: " + color;
        }

        function nextColor() {
            setColor(colors[i]);
            i = (i + 1) % colors.length;
        }
    </script>
</body>
</html>`
  },
  {
    id: 'age-checker',
    name: 'Age Checker',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Age Checker</title>
</head>
<body>
    <h2>Age Checker</h2>
    <input type="number" id="ageInput" placeholder="Enter your age">
    <button onclick="checkAge()">Check</button>
    <p id="result"></p>

    <script>
        function checkAge() {
            let val = document.getElementById("ageInput").value;
            let res = document.getElementById("result");

            if (val === "") {
                res.style.color = "red";
                res.innerText = "Please enter an age.";
                return;
            }

            let age = Number(val);

            if (age < 0 || age > 120) {
                res.style.color = "red";
                res.innerText = "Invalid input.";
            } else if (age >= 18) {
                res.style.color = "green";
                res.innerText = "Adult";
            } else {
                res.style.color = "blue";
                res.innerText = "Minor";
            }
        }
    </script>
</body>
</html>`
  }
];
