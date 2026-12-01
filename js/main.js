class Student {
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    get name() {
        return this.#name;
    }

    set name(value) {
        if (value.trim() === "") {
            throw new Error("اسم الطالب مطلوب");
        }
        this.#name = value.trim();
    }

    get grade1() {
        return this.#grade1;
    }

    set grade1(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("درجة المادة الأولى لازم تكون رقم بين 0 و 100");
        }
        this.#grade1 = Number(value);
    }

    get grade2() {
        return this.#grade2;
    }

    set grade2(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("درجة المادة الثانيه لازم تكون رقم بين 0 و 100");
        }
        this.#grade2 = Number(value);
    }
    get grade3() {
        return this.#grade3;
    }

    set grade3(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("درجة المادة الثالثه لازم تكون رقم بين 0 و 100");
        }
        this.#grade3 = Number(value);
    }
    get attendance() {
        return this.#attendance;
    }

    set attendance(value) {
        if (value === "" || value < 0 || value > 100) {
            throw new Error("نسبه الحضور لازم تكون رقم بين 0 و 100");
        }
        this.#attendance = Number(value);
    }

    getAverage() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

const studentsList = [];
const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");
const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

addBtn.onclick = function () {
try {
const student = new Student(
            nameInput.value,
            grade1Input.value,
            grade2Input.value,
            grade3Input.value,
            attendanceInput.value
        );
        studentsList.push(student);
        errorBox.innerHTML = "";
        studentsBox.innerHTML += `<p>${student.name}</p>`;
        nameInput.value = "";
        grade1Input.value = "";
        grade2Input.value = "";
        grade3Input.value = "";
        attendanceInput.value = "";
    } catch (error) {
errorBox.innerHTML = error.message;
    }
};

mercyBtn.onclick = function () {
const struggling = studentsList.filter(s => s.getAverage() >= 40 && s.getAverage() <= 49);
const boosted = struggling.map(s => ({ name: s.name, avg: s.getAverage() + 10 }));
const total = boosted.reduce((sum, s) => sum + s.avg, 0);
    const overall = boosted.length > 0 ? total / boosted.length : 0;
    reportBox.innerHTML = `
        <h4>التقرير النهائي للجنة الرأفة</h4>
        <p>عدد الطلاب المتعثرين: ${boosted.length}</p>
        <p>أسماؤهم: ${boosted.map(s => s.name).join("، ")}</p>
        <p>المتوسط العام بعد الرأفة: ${overall.toFixed(2)}</p>
    `;
};