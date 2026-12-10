//o export default informa que este componente pode ser exportado para fora da página
//o function Navbar importa um componente React da Biblioteca
export default function Navbar(){
    //o return vai retornar o componente visualmente
    return(
        <nav className="navbar">
            <div className="logo">
                <h2>Nair Teca</h2>
                <p>Turning curiosity into meaningul digital experiences.</p>
            </div>

            <ul className="nav-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#aboutme">About Me</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contacts">Contacts</a></li>
            </ul>
        </nav>
    );
}