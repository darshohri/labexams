// Preloaded files displayed in the WDD Notepad++ workspace.

window.WDD_FILES = [
  {
    id: 'registration-form',
    name: 'Registration Form',
    language: 'Hyper Text Markup Language file',
    code: `<!DOCTYPE html>
<html>
<head>
  <title>Student Registration Form</title>
</head>
<body>
  <h2>Student Registration Form</h2>
  <form>
    <label>Full Name: <input type="text" name="name"></label><br><br>

    <label>Email: <input type="email" name="email"></label><br><br>

    <label>Mobile Number: <input type="tel" name="mobile"></label><br><br>

    <label>Date of Birth: <input type="date" name="dob"></label><br><br>

    Gender:
    <label><input type="radio" name="gender" value="male"> Male</label>
    <label><input type="radio" name="gender" value="female"> Female</label>
    <label><input type="radio" name="gender" value="other"> Other</label><br><br>

    <label>Course:
      <select name="course">
        <option value="btech">B.Tech</option>
        <option value="bca">BCA</option>
        <option value="bsc">B.Sc</option>
        <option value="mca">MCA</option>
      </select>
    </label><br><br>

    <label>Address:<br>
      <textarea name="address" rows="3" cols="25"></textarea>
    </label><br><br>

    <input type="submit" value="Submit">
    <input type="reset" value="Reset">
  </form>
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
  }
];
