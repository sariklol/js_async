async function getComments() {

    let card = document.createElement('div')
    card.classList.add('card')

    let load = document.createElement('h2')
    load.innerHTML = 'Loading...'
    load.classList.add('load')
    document.body.append(load)

    try {

        let res = await fetch('https://jsonplaceholder.typicode.com/comments')
        let data = await res.json()

        document.body.removeChild(load)

        data.forEach(comment => {

            let { name, email, body } = comment

            let smthName = document.createElement('h2')
            let smthEmail = document.createElement('h3')
            let smthText = document.createElement('p')
            let smthItem = document.createElement('div')
            smthItem.classList.add('smth-item')

            smthName.innerHTML = `Title: ${name}`
            smthEmail.innerHTML = `Email: ${email}`
            smthText.innerHTML = `Description: ${body}`

            smthItem.append(smthName, smthEmail, smthText)
            card.append(smthItem)
            document.body.append(card)

        });

    } catch {

        console.log('Error')

    }
}

getComments()