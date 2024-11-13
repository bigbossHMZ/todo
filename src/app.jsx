import React from 'react';
import { TodoLists } from './components/todo-list/TodoList'

// ajouter un sort checked puis unchecked
// ajouter un filtre checked unchecked
// Aller dans les autres projets dont react playground pour rendre les components plus générique et implémenter ce qui sont utiles dans mes nouveaux projets
// utilise aussi react playground pour générer les classes customs css les plus basique pour ne pas toujours me répeter dans mes fichier CSS et plutot
// juste mettre des classe utilises dans mes component.


function Logo() {
    return <h1>Todo.</h1>
}

function DarkModeToggle() {
    return <button className="dark-mode-toggle">Dark</button>
}

function Header() {
    return <header>
        <Logo />
        <DarkModeToggle />
    </header>
}

function Main() {
    return <main>
        <TodoLists />
    </main>
}

function Body() {
    return <div className="body">
        <Header />
        <Main />
    </div>
};

export default function App() {
    return <Body />
}
