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
    <title>Weekly Timetable</title>
</head>
<body>
    <h2>Weekly Timetable</h2>
    <img src="logo.png" width="100" height="100" alt="College Logo">

    <table border="1">
        <caption>Semester III - Division A</caption>
        <tr>
            <th>Day</th>
            <th>9:00-10:00</th>
            <th>10:00-11:00</th>
            <th>11:00-12:00</th>
        </tr>
        <tr>
            <td>Monday</td>
            <td>HTML</td>
            <td>CSS</td>
            <td>JavaScript</td>
        </tr>
        <tr>
            <td>Tuesday</td>
            <td colspan="2">Lab Session</td>
            <td>Node.js</td>
        </tr>
        <tr>
            <td>Wednesday</td>
            <td rowspan="2">Library</td>
            <td>Revision</td>
            <td>Quiz</td>
        </tr>
        <tr>
            <td>Thursday</td>
            <td>Seminar</td>
            <td>Doubt Session</td>
        </tr>
    </table>

    <br>
    <a href="syllabus.html">View Syllabus</a>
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
    <h2>Change Background &amp; Text Color</h2>

    <h3>Background Color</h3>
    <button onclick="setColor('lightblue')">Blue</button>
    <button onclick="setColor('lightgreen')">Green</button>
    <button onclick="setColor('lightyellow')">Yellow</button>
    <button onclick="setColor('lightpink')">Pink</button>
    <button onclick="nextColor()">Change Color</button>
    <button onclick="setColor('white')">Reset</button>

    <p id="colorName">Current Background Color: white</p>

    <h3>Text Color</h3>
    <button onclick="setTextColor('darkblue')">Dark Blue</button>
    <button onclick="setTextColor('darkred')">Dark Red</button>
    <button onclick="setTextColor('darkgreen')">Dark Green</button>
    <button onclick="setTextColor('purple')">Purple</button>
    <button onclick="nextTextColor()">Change Text Color</button>
    <button onclick="setTextColor('black')">Reset Text</button>

    <p id="textColorName">Current Text Color: black</p>

    <script>
        let colors = ["lightblue", "lightgreen", "lightyellow", "lightpink", "lavender", "peachpuff"];
        let i = 0;

        let textColors = ["darkblue", "darkred", "darkgreen", "purple", "brown", "navy"];
        let j = 0;

        function setColor(color) {
            document.body.style.backgroundColor = color;
            document.getElementById("colorName").innerText = "Current Background Color: " + color;
        }

        function nextColor() {
            setColor(colors[i]);
            i = (i + 1) % colors.length;
        }

        function setTextColor(color) {
            document.body.style.color = color;
            document.getElementById("textColorName").innerText = "Current Text Color: " + color;
        }

        function nextTextColor() {
            setTextColor(textColors[j]);
            j = (j + 1) % textColors.length;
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
  },
  {
    id: 'portfolio-resume',
    name: 'Portfolio/Resume',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Portfolio</title>
</head>
<body>
    <header align="center">
        <h1>Name</h1>
        <p><b>B.Tech Computer Engineering Student</b></p>
        <nav>
            <a href="#about">About</a> |
            <a href="#education">Education</a> |
            <a href="#skills">Skills</a> |
            <a href="#projects">Projects</a> |
            <a href="#contact">Contact</a>
        </nav>
    </header>

    <hr>

    <section id="about">
        <h2>About Me</h2>
        <img src="profile.jpg" alt="Profile Photo" width="120" height="120">
        <p>I am a Semester 3 B.Tech student interested in web development, Python, and software engineering.</p>
    </section>

    <hr>

    <section id="education">
        <h2>Education</h2>
        <table border="1" cellpadding="8" cellspacing="0" width="80%">
            <tr bgcolor="lightgray">
                <th>Course</th>
                <th>Institute</th>
                <th>Year</th>
                <th>Score</th>
            </tr>
            <tr align="center">
                <td>B.Tech Computer Engineering</td>
                <td>NMIMS Chandigarh</td>
                <td>2025 - 2029</td>
                <td>8.2 CGPA</td>
            </tr>
            <tr align="center">
                <td>Class 12 (CBSE)</td>
                <td>Delhi Public School</td>
                <td>2025</td>
                <td>91%</td>
            </tr>
        </table>
    </section>

    <hr>

    <section id="skills">
        <h2>Technical Skills</h2>
        <ul>
            <li>HTML5 &amp; CSS3</li>
            <li>JavaScript</li>
            <li>C &amp; Python Programming</li>
            <li>Node.js Basics</li>
        </ul>
    </section>

    <hr>

    <section id="projects">
        <h2>Projects</h2>
        <ol>
            <li><b>Student Grading System</b> - Calculates marks, percentage, and final grade for 6 subjects.</li>
            <li><b>Number Guessing Game</b> - Interactive browser game built with HTML and JavaScript.</li>
        </ol>
    </section>

    <hr>

    <section id="contact">
        <h2>Contact Me</h2>
        <form action="#" method="post">
            <label for="name">Name:</label><br>
            <input type="text" id="name" placeholder="Your Name" required><br><br>

            <label for="email">Email:</label><br>
            <input type="email" id="email" placeholder="Your Email" required><br><br>

            <label for="message">Message:</label><br>
            <textarea id="message" rows="4" cols="35" placeholder="Your Message"></textarea><br><br>

            <input type="submit" value="Send Message">
            <input type="reset" value="Clear">
        </form>
    </section>

    <hr>

    <footer align="center">
        <p>&copy; 2026 Name. All rights reserved.</p>
    </footer>
</body>
</html>`
  },
  {
    id: 'product-store',
    name: 'Product Card',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Box Model and Display</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: whitesmoke;
            text-align: center;
            margin: 20px;
        }
        .card {
            display: inline-block;
            width: 220px;
            background-color: white;
            border: 2px solid navy;
            padding: 15px;
            margin: 12px;
            text-align: left;
        }
        .price {
            color: green;
            font-weight: bold;
            font-size: 18px;
        }
        .btn {
            display: block;
            width: 100%;
            padding: 8px;
            background-color: navy;
            color: white;
            border: none;
        }
        .block-demo {
            display: block;
            background-color: lightyellow;
            border: 1px solid black;
            padding: 8px;
            margin: 10px auto;
            width: 60%;
        }
        .inline-demo {
            display: inline;
            background-color: lightblue;
            border: 1px solid black;
            padding: 5px;
        }
        .hidden-demo {
            display: none;
        }
    </style>
</head>
<body>
    <h1>Product Store (Box Model &amp; inline-block)</h1>

    <div class="card">
        <h3>Wireless Mouse</h3>
        <p>Smooth optical tracking with USB receiver.</p>
        <p class="price">₹699</p>
        <button class="btn">Buy Now</button>
    </div>

    <div class="card">
        <h3>Mechanical Keyboard</h3>
        <p>Compact layout with backlit keys.</p>
        <p class="price">₹2,499</p>
        <button class="btn">Buy Now</button>
    </div>

    <div class="card">
        <h3>Laptop Stand</h3>
        <p>Foldable aluminium stand for better posture.</p>
        <p class="price">₹899</p>
        <button class="btn">Buy Now</button>
    </div>

    <hr>

    <h2>CSS Display Properties</h2>
    <div class="block-demo">This uses display: block</div>
    <span class="inline-demo">Inline Item 1</span>
    <span class="inline-demo">Inline Item 2</span>
    <p class="hidden-demo">This paragraph is hidden using display: none</p>
</body>
</html>`
  },
  {
    id: 'restaurant-menu',
    name: 'Restaurant Menu',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Spice Junction Menu</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: ivory;
            margin: 20px;
        }
        h1, h2 {
            color: maroon;
        }
        table {
            width: 70%;
            border-collapse: collapse;
            background-color: white;
        }
        th, td {
            border: 1px solid maroon;
            padding: 10px;
            text-align: left;
        }
        th {
            background-color: maroon;
            color: white;
        }
        dt {
            font-weight: bold;
            color: darkred;
            margin-top: 8px;
        }
    </style>
</head>
<body>
    <h1>Spice Junction Restaurant</h1>

    <h2>Menu Categories (Nested List)</h2>
    <ul>
        <li>Starters
            <ol>
                <li>Paneer Tikka</li>
                <li>Veg Spring Roll</li>
            </ol>
        </li>
        <li>Main Course
            <ol>
                <li>Dal Makhani</li>
                <li>Shahi Paneer</li>
            </ol>
        </li>
    </ul>

    <h2>Chef's Specials (Description List)</h2>
    <dl>
        <dt>Paneer Tikka</dt>
        <dd>Char-grilled cottage cheese cubes marinated in curd and spices.</dd>
        <dt>Dal Makhani</dt>
        <dd>Slow-cooked black lentils finished with butter and cream.</dd>
    </dl>

    <h2>Price Table</h2>
    <table>
        <tr>
            <th>Item</th>
            <th>Category</th>
            <th>Price (₹)</th>
        </tr>
        <tr>
            <td>Paneer Tikka</td>
            <td>Starter</td>
            <td>240</td>
        </tr>
        <tr>
            <td>Dal Makhani</td>
            <td>Main Course</td>
            <td>280</td>
        </tr>
        <tr>
            <td>Butter Naan</td>
            <td>Bread</td>
            <td>50</td>
        </tr>
    </table>
</body>
</html>`
  },
  {
    id: 'shopping-cart-gst',
    name: 'Shopping Cart + GST',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shopping Bill Calculator</title>
</head>
<body>
    <h2>Shopping Cart &amp; GST Bill Calculator</h2>

    <input type="text" id="item" placeholder="Item Name">
    <input type="number" id="price" placeholder="Price (₹)">
    <input type="number" id="qty" placeholder="Quantity">
    <button onclick="addItem()">Add Item</button>
    <button onclick="clearBill()">Clear Bill</button>
    <br><br>

    <table border="1" cellpadding="8" cellspacing="0">
        <thead>
            <tr>
                <th>Item</th>
                <th>Price (₹)</th>
                <th>Qty</th>
                <th>Total (₹)</th>
            </tr>
        </thead>
        <tbody id="billBody"></tbody>
    </table>

    <p id="subtotal">Subtotal: ₹0.00</p>
    <p id="gst">GST (18%): ₹0.00</p>
    <h3 id="grandTotal">Grand Total: ₹0.00</h3>

    <script>
        let subtotal = 0;

        function addItem() {
            let item = document.getElementById("item").value.trim();
            let price = Number(document.getElementById("price").value);
            let qty = Number(document.getElementById("qty").value);

            if (item == "" || price <= 0 || qty <= 0) {
                alert("Enter valid item, price, and quantity.");
                return;
            }

            let rowTotal = price * qty;
            subtotal = subtotal + rowTotal;

            let tbody = document.getElementById("billBody");
            tbody.innerHTML +=
                "<tr>" +
                "<td>" + item + "</td>" +
                "<td>" + price + "</td>" +
                "<td>" + qty + "</td>" +
                "<td>" + rowTotal + "</td>" +
                "</tr>";

            updateSummary();

            document.getElementById("item").value = "";
            document.getElementById("price").value = "";
            document.getElementById("qty").value = "";
        }

        function updateSummary() {
            let gst = subtotal * 0.18;
            let grand = subtotal + gst;

            document.getElementById("subtotal").innerText = "Subtotal: ₹" + subtotal.toFixed(2);
            document.getElementById("gst").innerText = "GST (18%): ₹" + gst.toFixed(2);
            document.getElementById("grandTotal").innerText = "Grand Total: ₹" + grand.toFixed(2);
        }

        function clearBill() {
            subtotal = 0;
            document.getElementById("billBody").innerHTML = "";
            updateSummary();
        }
    </script>
</body>
</html>`
  },
  {
    id: 'mcq-app',
    name: 'MCQ App',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>WDD Quiz</title>
</head>
<body>
    <h2>Web Development Quiz</h2>

    <form onsubmit="return checkQuiz()">
        <p>1. Which tag is used to create a hyperlink in HTML?</p>
        <input type="radio" name="q1" id="q1a"> &lt;link&gt;<br>
        <input type="radio" name="q1" id="q1b"> &lt;a&gt;<br>
        <input type="radio" name="q1" id="q1c"> &lt;href&gt;<br>

        <p>2. Which CSS property changes text color?</p>
        <input type="radio" name="q2" id="q2a"> color<br>
        <input type="radio" name="q2" id="q2b"> font-color<br>
        <input type="radio" name="q2" id="q2c"> text-color<br>

        <p>3. Which method selects an element by ID in JavaScript?</p>
        <input type="radio" name="q3" id="q3a"> getElement()<br>
        <input type="radio" name="q3" id="q3b"> queryId()<br>
        <input type="radio" name="q3" id="q3c"> getElementById()<br><br>

        <button type="submit">Submit Quiz</button>
        <button type="reset" onclick="resetScore()">Reset</button>
    </form>

    <h3 id="score"></h3>

    <script>
        function checkQuiz() {
            let score = 0;

            if (document.getElementById("q1b").checked) {
                score++;
            }
            if (document.getElementById("q2a").checked) {
                score++;
            }
            if (document.getElementById("q3c").checked) {
                score++;
            }

            document.getElementById("score").innerText = "Your Score: " + score + " / 3";
            return false;
        }

        function resetScore() {
            document.getElementById("score").innerText = "";
        }
    </script>
</body>
</html>`
  },
  {
    id: 'digital-clock',
    name: 'Digital Clock',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Digital Clock and Timer</title>
</head>
<body>
    <h2>Live Digital Clock</h2>
    <h1 id="clock"></h1>

    <hr>

    <h2>Countdown Timer</h2>
    <input type="number" id="seconds" placeholder="Enter seconds">
    <button onclick="startTimer()">Start</button>
    <button onclick="stopTimer()">Stop</button>
    <button onclick="resetTimer()">Reset</button>
    <h2 id="timerDisplay">0</h2>

    <script>
        function updateClock() {
            let now = new Date();
            document.getElementById("clock").innerText = now.toLocaleTimeString();
        }
        updateClock();
        setInterval(updateClock, 1000);

        let timeLeft = 0;
        let timerId = null;

        function startTimer() {
            if (timerId !== null) {
                return;
            }
            if (timeLeft <= 0) {
                timeLeft = Number(document.getElementById("seconds").value);
            }
            if (timeLeft <= 0) {
                alert("Enter seconds greater than 0.");
                return;
            }

            document.getElementById("timerDisplay").innerText = timeLeft;

            timerId = setInterval(function () {
                timeLeft--;
                document.getElementById("timerDisplay").innerText = timeLeft;

                if (timeLeft <= 0) {
                    clearInterval(timerId);
                    timerId = null;
                    document.getElementById("timerDisplay").innerText = "Time Up!";
                }
            }, 1000);
        }

        function stopTimer() {
            clearInterval(timerId);
            timerId = null;
        }

        function resetTimer() {
            stopTimer();
            timeLeft = 0;
            document.getElementById("seconds").value = "";
            document.getElementById("timerDisplay").innerText = "0";
        }
    </script>
</body>
</html>`
  },
  {
    id: 'armstrong-leap-vowels-temp-bmi',
    name: 'Armstrong/Leap/Vowels/Temp/BMI',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Basic JS Pack 2</title>
</head>
<body>
    <h2>Number Checks</h2>
    <input type="number" id="num" placeholder="Enter a number or year">
    <button onclick="checkArmstrong()">Armstrong</button>
    <button onclick="printTable()">Table</button>
    <button onclick="checkLeap()">Leap Year</button>
    <p id="numOut"></p>

    <hr>

    <h2>Vowel Counter</h2>
    <input type="text" id="text" placeholder="Enter a sentence">
    <button onclick="countVowels()">Count Vowels</button>
    <p id="vowelOut"></p>

    <hr>

    <h2>Temperature Converter (C to F)</h2>
    <input type="number" id="celsius" placeholder="Enter Celsius">
    <button onclick="convertTemp()">Convert</button>
    <p id="tempOut"></p>

    <hr>

    <h2>BMI Calculator</h2>
    <input type="number" id="weight" placeholder="Weight (kg)">
    <input type="number" id="height" placeholder="Height (cm)">
    <button onclick="calcBMI()">Calculate BMI</button>
    <p id="bmiOut"></p>

    <script>
        function checkArmstrong() {
            let str = document.getElementById("num").value;
            let n = Number(str);
            let digits = str.length;
            let temp = n;
            let sum = 0;

            while (temp > 0) {
                let rem = temp % 10;
                sum = sum + Math.pow(rem, digits);
                temp = Math.floor(temp / 10);
            }

            if (sum == n && str != "") {
                document.getElementById("numOut").innerText = n + " is an Armstrong number.";
            } else {
                document.getElementById("numOut").innerText = n + " is not an Armstrong number.";
            }
        }

        function printTable() {
            let n = Number(document.getElementById("num").value);
            let res = "";
            for (let i = 1; i <= 10; i++) {
                res = res + n + " x " + i + " = " + (n * i) + "<br>";
            }
            document.getElementById("numOut").innerHTML = res;
        }

        function checkLeap() {
            let y = Number(document.getElementById("num").value);
            if ((y % 4 == 0 && y % 100 != 0) || (y % 400 == 0)) {
                document.getElementById("numOut").innerText = y + " is a Leap Year.";
            } else {
                document.getElementById("numOut").innerText = y + " is not a Leap Year.";
            }
        }

        function countVowels() {
            let str = document.getElementById("text").value.toLowerCase();
            let count = 0;
            for (let i = 0; i < str.length; i++) {
                let ch = str[i];
                if (ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u") {
                    count++;
                }
            }
            document.getElementById("vowelOut").innerText = "Total Vowels: " + count;
        }

        function convertTemp() {
            let c = Number(document.getElementById("celsius").value);
            let f = (c * 9 / 5) + 32;
            document.getElementById("tempOut").innerText = c + "°C = " + f.toFixed(2) + "°F";
        }

        function calcBMI() {
            let w = Number(document.getElementById("weight").value);
            let h = Number(document.getElementById("height").value) / 100;
            let bmi = w / (h * h);
            document.getElementById("bmiOut").innerText = "BMI: " + bmi.toFixed(2);
        }
    </script>
</body>
</html>`
  },
  {
    id: 'student-directory',
    name: 'Student Directory',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Directory</title>
</head>
<body>
    <h2>Student Directory</h2>

    <input type="text" id="roll" placeholder="Roll No">
    <input type="text" id="name" placeholder="Student Name">
    <input type="text" id="course" placeholder="Course">
    <button onclick="addStudent()">Add Student</button>
    <br><br>

    <input type="text" id="search" placeholder="Search by name" onkeyup="displayStudents()">
    <br><br>

    <table border="1" cellpadding="8" cellspacing="0">
        <thead>
            <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Course</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody id="tableBody"></tbody>
    </table>

    <script>
        let students = [
            { roll: "101", name: "Riya", course: "B.Tech" },
            { roll: "102", name: "Kabir", course: "BCA" }
        ];

        function displayStudents() {
            let query = document.getElementById("search").value.toLowerCase();
            let tbody = document.getElementById("tableBody");
            tbody.innerHTML = "";

            for (let i = 0; i < students.length; i++) {
                let s = students[i];
                if (s.name.toLowerCase().indexOf(query) != -1) {
                    tbody.innerHTML +=
                        "<tr>" +
                        "<td>" + s.roll + "</td>" +
                        "<td>" + s.name + "</td>" +
                        "<td>" + s.course + "</td>" +
                        "<td><button onclick='deleteStudent(" + i + ")'>Delete</button></td>" +
                        "</tr>";
                }
            }
        }

        function addStudent() {
            let roll = document.getElementById("roll").value.trim();
            let name = document.getElementById("name").value.trim();
            let course = document.getElementById("course").value.trim();

            if (roll == "" || name == "" || course == "") {
                alert("Fill all fields.");
                return;
            }

            students.push({ roll: roll, name: name, course: course });

            document.getElementById("roll").value = "";
            document.getElementById("name").value = "";
            document.getElementById("course").value = "";
            displayStudents();
        }

        function deleteStudent(index) {
            students.splice(index, 1);
            displayStudents();
        }

        displayStudents();
    </script>
</body>
</html>`
  },
  {
    id: 'area-perimeter',
    name: 'Area/Perimeter',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Area and Perimeter Calculator</title>
</head>
<body>
    <h2>Area &amp; Perimeter Calculator</h2>

    <h3>Rectangle</h3>
    <input type="number" id="length" placeholder="Length">
    <input type="number" id="breadth" placeholder="Breadth">
    <button onclick="calcRectangle()">Calculate</button>
    <p id="rectOut"></p>

    <h3>Square</h3>
    <input type="number" id="side" placeholder="Side">
    <button onclick="calcSquare()">Calculate</button>
    <p id="sqOut"></p>

    <h3>Circle</h3>
    <input type="number" id="radius" placeholder="Radius">
    <button onclick="calcCircle()">Calculate</button>
    <p id="cirOut"></p>

    <h3>Triangle</h3>
    <input type="number" id="base" placeholder="Base">
    <input type="number" id="height" placeholder="Height">
    <input type="number" id="s1" placeholder="Side 1">
    <input type="number" id="s2" placeholder="Side 2">
    <input type="number" id="s3" placeholder="Side 3">
    <button onclick="calcTriangle()">Calculate</button>
    <p id="triOut"></p>

    <script>
        function calcRectangle() {
            let l = Number(document.getElementById("length").value);
            let b = Number(document.getElementById("breadth").value);
            let area = l * b;
            let peri = 2 * (l + b);
            document.getElementById("rectOut").innerText = "Area: " + area + " | Perimeter: " + peri;
        }

        function calcSquare() {
            let s = Number(document.getElementById("side").value);
            let area = s * s;
            let peri = 4 * s;
            document.getElementById("sqOut").innerText = "Area: " + area + " | Perimeter: " + peri;
        }

        function calcCircle() {
            let r = Number(document.getElementById("radius").value);
            let area = 3.14 * r * r;
            let peri = 2 * 3.14 * r;
            document.getElementById("cirOut").innerText = "Area: " + area.toFixed(2) + " | Circumference: " + peri.toFixed(2);
        }

        function calcTriangle() {
            let base = Number(document.getElementById("base").value);
            let height = Number(document.getElementById("height").value);
            let s1 = Number(document.getElementById("s1").value);
            let s2 = Number(document.getElementById("s2").value);
            let s3 = Number(document.getElementById("s3").value);
            let area = 0.5 * base * height;
            let peri = s1 + s2 + s3;
            document.getElementById("triOut").innerText = "Area: " + area + " | Perimeter: " + peri;
        }
    </script>
</body>
</html>`
  },
  {
    id: 'form-validation',
    name: 'Form Validation',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Login Form</title>
</head>
<body>
    <form onsubmit="return validate();">
        Username: <input type="text" id="user"><br>
        Password: <input type="password" id="pass"><br>
        Confirm Password: <input type="password" id="cpass"><br>
        <input type="checkbox" id="terms"> I agree to the terms<br>
        <input type="submit" value="Login">
    </form>
    <p id="err"></p>

    <script>
        function validate() {
            var u = document.getElementById("user").value;
            var p = document.getElementById("pass").value;
            var c = document.getElementById("cpass").value;
            var t = document.getElementById("terms").checked;
            var err = document.getElementById("err");

            if (u.length < 5) {
                err.innerText = "Username must have at least 5 characters";
                return false;
            }
            if (p.length < 8 || p.length > 12) {
                err.innerText = "Password must have 8 to 12 characters";
                return false;
            }
            if (p != c) {
                err.innerText = "Passwords do not match";
                return false;
            }
            if (!t) {
                err.innerText = "Accept the terms";
                return false;
            }
            err.innerText = "";
            return true;
        }
    </script>
</body>
</html>`
  },
  {
    id: 'bulb-on-off',
    name: 'Bulb On/Off',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bulb On Off</title>
    <style>
        body {
            text-align: center;
            font-family: Arial, sans-serif;
            margin-top: 40px;
        }
        #bulb {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            border: 3px solid black;
            background-color: lightgray;
            margin: 20px auto;
        }
    </style>
</head>
<body>
    <h2>Bulb On / Off</h2>
    <div id="bulb"></div>
    <p id="status">Bulb is OFF</p>

    <button onclick="turnOn()">Turn ON</button>
    <button onclick="turnOff()">Turn OFF</button>

    <script>
        function turnOn() {
            let bulb = document.getElementById("bulb");
            bulb.style.backgroundColor = "yellow";
            bulb.style.boxShadow = "0 0 30px gold";
            document.getElementById("status").innerText = "Bulb is ON";
        }

        function turnOff() {
            let bulb = document.getElementById("bulb");
            bulb.style.backgroundColor = "lightgray";
            bulb.style.boxShadow = "none";
            document.getElementById("status").innerText = "Bulb is OFF";
        }
    </script>
</body>
</html>`
  },
  {
    id: 'show-hide-password',
    name: 'Show/Hide Password',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Show Hide Password</title>
</head>
<body>
    <h2>Show / Hide Password</h2>

    <label>Password:</label>
    <input type="password" id="pass" placeholder="Enter password">
    <button id="toggleBtn" onclick="togglePassword()">Show</button>

    <script>
        function togglePassword() {
            let pass = document.getElementById("pass");
            let btn = document.getElementById("toggleBtn");

            if (pass.type === "password") {
                pass.type = "text";
                btn.innerText = "Hide";
            } else {
                pass.type = "password";
                btn.innerText = "Show";
            }
        }
    </script>
</body>
</html>`
  },
  {
    id: 'font-size-changer',
    name: 'Font Size Changer',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Font Size Changer</title>
</head>
<body>
    <h2>Font Size Changer</h2>

    <input type="text" id="textInput" placeholder="Type your text here" onkeyup="showText()">
    <br><br>

    <button onclick="increaseSize()">Increase (+)</button>
    <button onclick="decreaseSize()">Decrease (-)</button>
    <button onclick="resetSize()">Reset</button>

    <p id="sizeInfo">Font Size: 20px</p>
    <p id="display" style="font-size: 20px;">Your typed text will appear here</p>

    <script>
        let size = 20;

        function showText() {
            let text = document.getElementById("textInput").value;
            let display = document.getElementById("display");
            display.innerText = text === "" ? "Your typed text will appear here" : text;
        }

        function increaseSize() {
            size = size + 4;
            document.getElementById("display").style.fontSize = size + "px";
            document.getElementById("sizeInfo").innerText = "Font Size: " + size + "px";
        }

        function decreaseSize() {
            if (size > 8) {
                size = size - 4;
                document.getElementById("display").style.fontSize = size + "px";
                document.getElementById("sizeInfo").innerText = "Font Size: " + size + "px";
            }
        }

        function resetSize() {
            size = 20;
            document.getElementById("display").style.fontSize = size + "px";
            document.getElementById("sizeInfo").innerText = "Font Size: " + size + "px";
        }
    </script>
</body>
</html>`
  },
  {
    id: 'popup',
    name: 'Popup',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Popup Based JS</title>
</head>
<body>
    <h2>JavaScript Popups Demo</h2>

    <button onclick="addWithPrompt()">Add Two Numbers (Prompt &amp; Alert)</button>
    <button onclick="confirmAction()">Delete Confirmation (Confirm)</button>
    <p id="output"></p>

    <script>
        function addWithPrompt() {
            let a = Number(prompt("Enter first number:"));
            let b = Number(prompt("Enter second number:"));
            let sum = a + b;

            alert("Sum = " + sum);
            document.getElementById("output").innerText = "Sum = " + sum;
        }

        function confirmAction() {
            let choice = confirm("Do you want to clear the output?");
            if (choice) {
                document.getElementById("output").innerText = "";
                alert("Output cleared.");
            } else {
                alert("Action cancelled.");
            }
        }
    </script>
</body>
</html>`
  },
  {
    id: 'patterns',
    name: 'Patterns',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nested Loop Patterns</title>
</head>
<body>
    <h2>Nested Loop Patterns</h2>

    <input type="number" id="rows" placeholder="Enter rows (e.g. 5)">
    <br><br>
    <button onclick="starTriangle()">Star Triangle</button>
    <button onclick="numberTriangle()">Number Triangle</button>
    <button onclick="invertedTriangle()">Inverted Triangle</button>
    <button onclick="starPyramid()">Star Pyramid</button>

    <pre id="patternOut"></pre>

    <script>
        function starTriangle() {
            let n = Number(document.getElementById("rows").value);
            let out = "";
            for (let i = 1; i <= n; i++) {
                for (let j = 1; j <= i; j++) {
                    out = out + "* ";
                }
                out = out + "\\n";
            }
            document.getElementById("patternOut").innerText = out;
        }

        function numberTriangle() {
            let n = Number(document.getElementById("rows").value);
            let out = "";
            for (let i = 1; i <= n; i++) {
                for (let j = 1; j <= i; j++) {
                    out = out + j + " ";
                }
                out = out + "\\n";
            }
            document.getElementById("patternOut").innerText = out;
        }

        function invertedTriangle() {
            let n = Number(document.getElementById("rows").value);
            let out = "";
            for (let i = n; i >= 1; i--) {
                for (let j = 1; j <= i; j++) {
                    out = out + "* ";
                }
                out = out + "\\n";
            }
            document.getElementById("patternOut").innerText = out;
        }

        function starPyramid() {
            let n = Number(document.getElementById("rows").value);
            let out = "";
            for (let i = 1; i <= n; i++) {
                for (let s = 1; s <= n - i; s++) {
                    out = out + " ";
                }
                for (let j = 1; j <= 2 * i - 1; j++) {
                    out = out + "*";
                }
                out = out + "\\n";
            }
            document.getElementById("patternOut").innerText = out;
        }
    </script>
</body>
</html>`
  },
  {
    id: 'even-odd-sod-reverse-largest',
    name: 'Even/Odd/SOD/Reverse/Largest',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Quick Number Logics</title>
</head>
<body>
    <h2>Single Number Operations</h2>
    <input type="number" id="num" placeholder="Enter a number">
    <button onclick="checkEvenOdd()">Even / Odd</button>
    <button onclick="sumOfDigits()">Sum of Digits</button>
    <button onclick="reverseNum()">Reverse Number</button>
    <p id="singleOut"></p>

    <hr>

    <h2>Largest of 3 Numbers</h2>
    <input type="number" id="n1" placeholder="Number 1">
    <input type="number" id="n2" placeholder="Number 2">
    <input type="number" id="n3" placeholder="Number 3">
    <button onclick="findLargest()">Find Largest</button>
    <p id="largeOut"></p>

    <hr>

    <h2>Simple &amp; Compound Interest</h2>
    <input type="number" id="principal" placeholder="Principal (₹)">
    <input type="number" id="rate" placeholder="Rate (%)">
    <input type="number" id="time" placeholder="Time (Years)">
    <button onclick="calcInterest()">Calculate</button>
    <p id="intOut"></p>

    <script>
        function checkEvenOdd() {
            let n = Number(document.getElementById("num").value);
            if (n % 2 == 0) {
                document.getElementById("singleOut").innerText = n + " is Even.";
            } else {
                document.getElementById("singleOut").innerText = n + " is Odd.";
            }
        }

        function sumOfDigits() {
            let n = Math.abs(Number(document.getElementById("num").value));
            let sum = 0;
            while (n > 0) {
                sum = sum + (n % 10);
                n = Math.floor(n / 10);
            }
            document.getElementById("singleOut").innerText = "Sum of digits = " + sum;
        }

        function reverseNum() {
            let n = Math.abs(Number(document.getElementById("num").value));
            let rev = 0;
            while (n > 0) {
                rev = rev * 10 + (n % 10);
                n = Math.floor(n / 10);
            }
            document.getElementById("singleOut").innerText = "Reversed Number = " + rev;
        }

        function findLargest() {
            let a = Number(document.getElementById("n1").value);
            let b = Number(document.getElementById("n2").value);
            let c = Number(document.getElementById("n3").value);
            let max;

            if (a >= b && a >= c) {
                max = a;
            } else if (b >= a && b >= c) {
                max = b;
            } else {
                max = c;
            }

            document.getElementById("largeOut").innerText = "Largest = " + max;
        }

        function calcInterest() {
            let p = Number(document.getElementById("principal").value);
            let r = Number(document.getElementById("rate").value);
            let t = Number(document.getElementById("time").value);

            let si = (p * r * t) / 100;
            let ci = p * Math.pow(1 + r / 100, t) - p;

            document.getElementById("intOut").innerText =
                "Simple Interest: ₹" + si.toFixed(2) + " | Compound Interest: ₹" + ci.toFixed(2);
        }
    </script>
</body>
</html>`
  },
  {
    id: 'profile-card',
    name: 'Profile Card',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Profile Card</title>
    <style>
        .card {
            width: 320px;
            padding: 15px;
            border: 3px dashed #333333;
            margin: 20px auto;
            background-color: #f9f9f9;
            text-align: center;
        }
        img {
            border: 2px solid gray;
            padding: 5px;
        }
        h2 {
            font-family: Georgia, serif;
            color: #1a237e;
        }
        p {
            font-size: 16px;
            color: #555555;
        }
        .title {
            font-style: italic;
        }
    </style>
</head>
<body>
    <div class="card">
        <img src="photo.jpg" width="100" height="100" alt="Profile">
        <h2>Rahul Sharma</h2>
        <p class="title">Web Developer</p>
        <p>Hyderabad, India</p>
    </div>
</body>
</html>`
  },
  {
    id: 'fruit-prices',
    name: 'Fruit Prices',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Fruit Price List</title>
    <style>
        table {
            width: 500px;
            border-collapse: collapse;
        }
        th, td {
            border: 1px solid black;
        }
        th {
            background-color: navy;
            color: white;
            font-size: 18px;
            padding: 8px;
        }
        td {
            padding: 8px;
            text-align: center;
        }
        .alt {
            background-color: lightgray;
        }
    </style>
</head>
<body>
    <h2>Fruit Price List</h2>
    <table>
        <caption>Wholesale Rates</caption>
        <tr>
            <th>Fruit</th>
            <th>Price per kg (Rs)</th>
            <th>Origin</th>
        </tr>
        <tr>
            <td>Apple</td>
            <td>180</td>
            <td>Kashmir</td>
        </tr>
        <tr class="alt">
            <td>Banana</td>
            <td>60</td>
            <td>Kerala</td>
        </tr>
        <tr>
            <td>Mango</td>
            <td>120</td>
            <td>Ratnagiri</td>
        </tr>
        <tr class="alt">
            <td>Orange</td>
            <td>90</td>
            <td>Nagpur</td>
        </tr>
        <tr>
            <td colspan="2">Fruits listed</td>
            <td>4</td>
        </tr>
    </table>
</body>
</html>`
  },
  {
    id: 'array-debugging',
    name: 'Array Debugging',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html>
<head>
    <title>Student Marks Summary</title>
</head>
<body>
<script>
var marks = [56, 72, 40, 90, 45];
var total = 0;
var highest = 0;
var passed = 0;

for (var i = 0; i < marks.length; i++) {
    total += marks[i];
    if (marks[i] > highest) {
        highest = marks[i];
    }
    if (marks[i] >= 40) {
        passed++;
    }
}

var average = total / marks.length;

function getRemark(avg) {
    if (avg >= 75) {
        return "Distinction";
    } else if (avg >= 60) {
        return "First Class";
    } else if (avg >= 40) {
        return "Pass";
    } else {
        return "Fail";
    }
}

document.write("Total = " + total + "<br>");
document.write("Average = " + average + "<br>");
document.write("Highest = " + highest + "<br>");
document.write("Passed = " + passed + "<br>");
document.write("Remark = " + getRemark(average));
</script>
</body>
</html>`
  },
  {
    id: 'simple-interest',
    name: 'Simple Interest',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Simple Interest Calculator</title>
</head>
<body>
    <h2>Simple Interest Calculator</h2>

    <label for="principal">Principal:</label>
    <input type="text" id="principal"><br><br>

    <label for="rate">Rate:</label>
    <input type="text" id="rate"><br><br>

    <label for="years">Years:</label>
    <input type="text" id="years"><br><br>

    <button onclick="calcSI()">Calculate</button>
    <br><br>
    <div id="result"></div>

    <script>
        function calcSI() {
            var pVal = document.getElementById("principal").value.trim();
            var rVal = document.getElementById("rate").value.trim();
            var tVal = document.getElementById("years").value.trim();
            var res = document.getElementById("result");

            var p = Number(pVal);
            var r = Number(rVal);
            var t = Number(tVal);

            if (pVal === "" || rVal === "" || tVal === "" || isNaN(p) || isNaN(r) || isNaN(t)) {
                res.innerText = "Enter valid numbers";
                return;
            }

            var si = (p * r * t) / 100;
            var status = si > 5000 ? "High Interest" : "Normal Interest";
            res.innerHTML = "Simple Interest = " + si + "<br>" + status;
        }
    </script>
</body>
</html>`
  },
  {
    id: 'prime-checker',
    name: 'Prime Checker',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Prime Number Checker</title>
</head>
<body>
    <script>
        var input = prompt("Enter a positive integer:");
        var n = Number(input);

        if (input === null || input.trim() === "" || isNaN(n) || n < 1 || !Number.isInteger(n)) {
            document.write("Invalid input");
        } else {
            var isPrime = true;

            if (n === 1) {
                isPrime = false;
            } else {
                for (var i = 2; i < n; i++) {
                    if (n % i === 0) {
                        isPrime = false;
                        break;
                    }
                }
            }

            if (isPrime) {
                document.write(n + " is a prime number.<br>");
            } else {
                document.write(n + " is not a prime number.<br>");
            }

            var primes = "";
            for (var num = 2; num <= n; num++) {
                var primeFlag = true;
                for (var d = 2; d < num; d++) {
                    if (num % d === 0) {
                        primeFlag = false;
                        break;
                    }
                }
                if (primeFlag) {
                    primes += num + " ";
                }
            }

            document.write("Prime numbers from 2 to " + n + ": " + primes.trim());
        }
    </script>
</body>
</html>`
  }
];

window.WDD_FILES.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
