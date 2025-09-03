const questions = [
    "I enjoy solving logical problems.",
    "I like working with technology.",
    "I am interested in how people think and behave.",
    "I enjoy helping others with their problems.",
    "I like working with numbers and data.",
    "I enjoy being creative and making designs.",
    "I like learning about science and how things work.",
    "I am interested in business and entrepreneurship.",
    "I enjoy teamwork and collaboration.",
    "I like researching and analyzing information."
  ];
  
  const answers = ["Strongly Agree", "Agree", "Neutral", "Disagree"];
  
  // If on assessment page, load questions
  if (document.getElementById("questions")) {
    const questionContainer = document.getElementById("questions");
    questions.forEach((q, i) => {
      const div = document.createElement("div");
      div.classList.add("question");
      div.innerHTML = `<p>${i + 1}. ${q}</p>`;
      const ansDiv = document.createElement("div");
      ansDiv.classList.add("answers");
      answers.forEach(ans => {
        ansDiv.innerHTML += `<label><input type='radio' name='q${i}' value='${ans}' required> ${ans}</label>`;
      });
      div.appendChild(ansDiv);
      questionContainer.appendChild(div);
    });
  
    document.getElementById("assessmentForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const formData = new FormData(this);
      let score = 0;
      for (let [, val] of formData.entries()) {
        if (val === "Strongly Agree") score += 3;
        else if (val === "Agree") score += 2;
        else if (val === "Neutral") score += 1;
      }
  
      let suggestion = "";
      if (score >= 25) suggestion = "Computer Science";
      else if (score >= 18) suggestion = "Psychology";
      else if (score >= 12) suggestion = "Business Administration";
      else suggestion = "Arts and Design";
  
      const result = {
        date: new Date().toLocaleString(),
        score,
        suggestion
      };
  
      let pastResults = JSON.parse(localStorage.getItem("results")) || [];
      pastResults.push(result);
      localStorage.setItem("results", JSON.stringify(pastResults));
  
      alert(`Your suggested course: ${suggestion}`);
      window.location.href = "results.html";
    });
  }
  
  // If on results page, load results
  if (document.getElementById("resultList")) {
    const results = JSON.parse(localStorage.getItem("results")) || [];
    const list = document.getElementById("resultList");
    if (results.length === 0) {
      list.innerHTML = "<p>No past results found.</p>";
    } else {
      results.forEach(r => {
        const div = document.createElement("div");
        div.classList.add("result-box");
        div.innerHTML = `
          <p><strong>Date:</strong> ${r.date}</p>
          <p><strong>Score:</strong> ${r.score}</p>
          <p><strong>Suggested Course:</strong> ${r.suggestion}</p>`;
        list.appendChild(div);
      });
    }
  }
  