var tasks = [];

document.getElementById("btn").onclick = function () {
    var tasktext = document.getElementById("taskinput").value;
    var done = document.getElementById("statuscheck").checked;
    if (tasktext == "") {
        alert("Enter task");
        return;
    }else{
    tasks.push({ text: tasktext, completed: done });
    document.getElementById("taskinput").value = "";
    document.getElementById("statuscheck").checked = false;
    show();
    }
};
function show() {
    var tbody = document.getElementById("tasklst");
    tbody.innerHTML="";
    var completed=0;
    var pending=0;
    for (var i=0; i<tasks.length; i++) {
        var task=tasks[i];
        var row=tbody.insertRow();

        var cell1=row.insertCell(0);
        var cell2=row.insertCell(1);
        var cell3=row.insertCell(2);
        var cell4=row.insertCell(3);

        cell1.innerText=i + 1;
        cell2.innerText=task.text;
        if (task.completed==true) {
            cell3.innerText="completed";
            completed++;
        }
        else {
            cell3.innerText="pending";
            pending++;
        }
        cell4.innerHTML="<button onclick='toggle(" + i + ")'>Toggle</button>"
            + "<button onclick='deletetask(" + i + ")'>Delete</button>";
    }

        document.getElementById("total").innerText=tasks.length;
        document.getElementById("completed").innerText=completed;
        document.getElementById("pending").innerText=pending;
    }

    function toggle(i) {
        if (tasks[i].completed==true) {
            tasks[i].completed=false;
        }
        else {
            tasks[i].completed=true;
        }
        show();
    };

    function deletetask(i) {
        var del=[];
        for (var j=0; j<tasks.length; j++) {
            if (j!=i) {
                del.push(tasks[j]);
            }
            tasks=del;
            show();
        }
    }