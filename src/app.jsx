import { TodoLists } from '@/components/features/Todo';
import { Button, DarkModeToggle } from '@/components/ui';
import React, { useState } from 'react';



// FIXME: ajouter un filtre checked unchecked
// TODO: Aller dans les autres projets dont react playground pour rendre les components plus générique et implémenter ce qui sont utiles dans mes nouveaux projets
// utilise aussi react playground pour générer les classes customs css les plus basique pour ne pas toujours me répeter dans mes fichier CSS et plutot
// juste mettre des classe utilises dans mes component.


// TODO:ajouter un sort checked puis unchecked
function Logo() {
    return <h1>Todo.</h1>
}

function Header({ isDark, setIsDark }) {
    return <header>
        <Logo />
        <Button>Button</Button>
        <DarkModeToggle {...{ isDark, setIsDark }} />
    </header>
}

function Main() {
    return <main>
        <TodoLists />
    </main>
}

function Body() {
    const [isDark, setIsDark] = useState(false);

    return <div className={`body ${isDark && 'dark'}`}>
        <Header {...{ isDark, setIsDark }} />
        <Main />
    </div>
};

export default function App() {
    return <Body />
}
