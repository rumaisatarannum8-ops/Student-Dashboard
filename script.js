// TASK 1: LOAD DATA FROM LOCALSTORAGE
let students = JSON.parse(localStorage.getItem("students")) || [];

// TASK 2: CALCULATE GRADE
function getGrade(average) {
    if (average >= 80) {
        return "A+";
    } else if (average >= 70) {
        return "A";
    } else if (average >= 60) {
        return "A-";
    } else if (average >= 50) {
        return "B";
    } else if (average >= 40) {
        return "C";
    } else {
        return "F";
    }
}

// TASK 3: SAVE DATA TO LOCALSTORAGE
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

// TASK 4: ADD A NEW STUDENT RESULT
function addStudent(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const id = document.getElementById("studentId").value.trim();
    const englishValue = document.getElementById("english").value;
    const mathValue = document.getElementById("math").value;
    const computerValue = document.getElementById("computer").value;
    const message = document.getElementById("message");

    
    if (
        name === "" ||
        id === "" ||
        englishValue === "" ||
        mathValue === "" ||
        computerValue === ""
    ) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    
    const english = Number(englishValue);
    const math = Number(mathValue);
    const computer = Number(computerValue);

    
    if (
        !Number.isFinite(english) || english < 0 || english > 100 ||
        !Number.isFinite(math) || math < 0 || math > 100 ||
        !Number.isFinite(computer) || computer < 0 || computer > 100
    ) {
        message.textContent = "Marks must be between 0 and 100.";
        return;
    }

    
    const existingStudent = students.find(
        student => student.id.toLowerCase() === id.toLowerCase()
    );

    if (existingStudent) {
        message.textContent = "This Student ID already exists.";
        return;
    }

    
    const marks = [english, math, computer];
    const total = marks.reduce((sum, mark) => sum + mark, 0);
    const average = total / marks.length;
    const grade = getGrade(average);

    
    const student = {
        name: name,
        id: id,
        marks: marks,
        total: total,
        average: average,
        grade: grade
    };

    students.push(student);
    saveData();

    document.getElementById("resultForm").reset();
    message.textContent = "Student result added successfully!";
    displayStudents();
}

// TASK 5: DISPLAY STUDENT RESULTS
function displayStudents() {
    const resultTable = document.getElementById("resultTable");
    resultTable.innerHTML = "";

    const searchText = document.getElementById("searchInput").value.toLowerCase().trim();
    const selectedGrade = document.getElementById("gradeFilter").value;

    // Apply both the search and grade filters.
    const filteredStudents = students.filter(student => {
        const nameMatches = student.name.toLowerCase().includes(searchText);
        const idMatches = student.id.toLowerCase().includes(searchText);
        const searchMatches = nameMatches || idMatches;
        const gradeMatches = selectedGrade === "All" || student.grade === selectedGrade;

        return searchMatches && gradeMatches;
    });

    filteredStudents.forEach(student => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const idCell = document.createElement("td");
        idCell.textContent = student.id;

        const totalCell = document.createElement("td");
        totalCell.textContent = student.total;

        const averageCell = document.createElement("td");
        averageCell.textContent = Number(student.average).toFixed(2);

        const gradeCell = document.createElement("td");
        gradeCell.textContent = student.grade;

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", function () {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);

        row.append(
            nameCell,
            idCell,
            totalCell,
            averageCell,
            gradeCell,
            actionCell
        );

        resultTable.appendChild(row);
    });

    const totalMarksOfClass = students.reduce(
        (sum, student) => sum + Number(student.total),
        0
    );

    const classAverage = students.length > 0
        ? totalMarksOfClass / (students.length * 3)
        : 0;

    document.getElementById("summary").textContent =
        `Total Students: ${students.length} | Class Average: ${classAverage.toFixed(2)}`;
}

// TASK 6: DELETE STUDENT RESULT
function deleteStudent(id) {
    const student = students.find(
        student => student.id.toLowerCase() === id.toLowerCase()
    );

    if (!student) {
        return;
    }

    const confirmed = confirm(`Delete result of ${student.name}?`);

    if (confirmed) {
        students = students.filter(
            currentStudent => currentStudent.id.toLowerCase() !== id.toLowerCase()
        );

        saveData();
        displayStudents();
        document.getElementById("message").textContent =
            "Student result deleted successfully!";
    }
}

// TASK 7: EVENT HANDLING
document.getElementById("resultForm").addEventListener("submit", addStudent);

document.getElementById("searchInput").addEventListener("input", displayStudents);

document.getElementById("gradeFilter").addEventListener("change", displayStudents);

// TASK 8: INITIAL DISPLAY
displayStudents();