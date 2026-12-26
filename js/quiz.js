function corriger() {
    var note = 0;
    var correction = "";

    if (document.quiz.q1[0].checked) {
        note++;
    }
    if (document.quiz.q2[1].checked) {
        note++;
    }
    if (document.quiz.q3[2].checked) {
        note++;
    }
    if (document.quiz.q4[0].checked) {
        note++;
    }
    if (document.quiz.q5[1].checked) {
        note++;
    }
    if (document.quiz.q6[0].checked) {
        note++;
    }
    if (document.quiz.q7[2].checked) {
        note++;
    }
    if (document.quiz.q8[1].checked) {
        note++;
    }
    if (document.quiz.q9[0].checked) {
        note++;
    }
    if (document.quiz.q10[2].checked) {
        note++;
    }

    correction += "Question 1 : HyperText Mark-up Language\n";
    correction += "Question 2 : nav\n";
    correction += "Question 3 : img\n";
    correction += "Question 4 : href\n";
    correction += "Question 5 : color\n";
    correction += "Question 6 : background-color\n";
    correction += "Question 7 : le point (.)\n";
    correction += "Question 8 : border-radius\n";
    correction += "Question 9 : script\n";
    correction += "Question 10 : alert()";

    document.getElementById("note").value = note + " / 10";
    document.getElementById("correction").value = correction;

    if (note >= 5) {
        alert("Bravo ! Votre note est " + note + " / 10");
    } else {
        alert("Votre note est " + note + " / 10. Essayez encore !");
    }
}

function effacer() {
    document.getElementById("note").value = "";
    document.getElementById("correction").value = "";
}
