function start() {
    document.getElementById("container").innerHTML = '<p>If you want to start press the <button id="BeginBtn">begin</button> button.<br><button>BEGIN!<button></p>';
    document.getElementById('BeginBtn').addEventListener('click', function () { window.location.href = 'questions.html'; });
}

document.getElementById('kerdesek').addEventListener('click', function(event) {
    if (event.target.id === 'emath') {
        const sel = document.querySelector('input[name="emath"]:checked');
        if (!sel) {
            alert('Please select an answer');
            return;
        }
        if (sel.value === "2") {
            document.getElementById("kerdesek").innerHTML = `Good job!<br>Next: 6+7?<br>
            <label for="67"><input type="radio" id="67" name="mmath" value="67">67</label><br>
            <label for="76"><input type="radio" id="76" name="mmath" value="76">76</label><br>
            <label for="13"><input type="radio" id="13" name="mmath" value="13">13</label><br>
            <button id="mmath">✓</button><br>`;
        }
    } else if (event.target.id === 'mmath') {
        const sel = document.querySelector('input[name="mmath"]:checked');
        if (!sel) {
            alert('Please select an answer');
            return;
        }
        if (sel.value === "13") {
            document.getElementById("kerdesek").innerHTML = `Good job!<br>Next: 1.3 million x 23.483 + 2?<br>
            <label for="14"><input type="radio" id="14" name="hmath" value="14">14</label><br>
            <label for="29527900002"><input type="radio" id="29527900002" name="hmath" value="29527900002">29.527.900.002</label><br>
            <label for="dknow"><input type="radio" id="dknow" name="hmath" value="dknow">Dn't know</label><br>
            <button id="hmath">✓</button><br>`;
        }
    } else if (event.target.id === 'hmath') {
        const sel = document.querySelector('input[name="hmath"]:checked');
        if (!sel) {
            alert('Please select an answer');
            return;
        }
        if (sel.value === "30527900002" || sel.value === "dknow") {
            
        }
    }
});