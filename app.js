function replaceText () {
    let paragraph = document.getElementById('paragraph').innerText;
    let search = document.getElementById('search').value;
    let replace = document.getElementById('replace').value;

    let changeText = new RegExp(search, "gi");
    let newParagraph = paragraph.replace(changeText, replace)
    

    document.getElementById('paragraph').innerText = newParagraph;
}