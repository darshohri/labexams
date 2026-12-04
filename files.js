// Preloaded files displayed in the Notepad++ workspace.

window.WDD_FILES = [
  {
    id: 'registration-form',
    name: 'Registration Form',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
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
</html>`
  },
  {
    id: 'random-number-generator',
    name: 'Random Number Generator',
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
    code: `<!DOCTYPE html>
<html>
<head>
  <title>Calculate Your Grades</title>
</head>
<body>
  <center>
    <h1>Calculate Your Grades</h1>
    <p>Enter your marks for all 6 subjects</p>
  </center>

  <form id="grade-form">
    <table border="1" cellpadding="10" cellspacing="0" align="center">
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
    <center>
      <button type="submit">Calculate Grades</button>
    </center>
  </form>
  <br>
  
  <center>
    <h2>Final Result</h2>
    <p id="total"></p>
    <p id="percentage"></p>
    <p id="grade"></p>
    <br>
    <a href="index.html">Back to Grading Criteria</a>
  </center>

  <script src="main.js"></script>
</body>
</html>`
  }
];
