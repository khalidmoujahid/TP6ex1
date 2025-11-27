document.addEventListener('DOMContentLoaded', function() {

    let maDiv = document.getElementById('maDiv');
    let monParagraphe = document.getElementById('monParagraphe');

    if (!maDiv || !monParagraphe) {
        console.error("Les éléments 'maDiv' ou 'monParagraphe' n'ont pas été trouvés.");
        return;
    }

    monParagraphe.textContent = 'Le texte a été modifié';
    monParagraphe.style.backgroundColor = 'lightblue';
    monParagraphe.style.textAlign = 'center';
    monParagraphe.style.padding = '15px';
    monParagraphe.style.borderRadius = '4px';

    maDiv.addEventListener('click', function() {
        monParagraphe.textContent = 'Un clic a été détecté';
    });
    
    console.log("L'exercice de manipulation du DOM a été exécuté avec succès!");
});