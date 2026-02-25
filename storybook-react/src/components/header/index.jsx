import './styles.css'

const Button = ({btncolor1, fontcolor1, btncolor2, fontcolor2}) => {
    const buttonStyle = {
        '--fontcolor1': fontcolor1,
        '--btncolor1': btncolor1
    }
    return (
        <button className='btn-header1' style={buttonStyle}
    )
}

export function Header ({logo , itemnav1 , itemnav2 , itemnav3, btntext1, btntext2}) {
    return (
        <header>
            <div className="logo-container">
                <img src={logo} alt="logo"/>
            </div>
            
            <nav>
                <ul>
                    <li>{itemnav1}</li>
                    <li>{itemnav2}</li>
                    <li>{itemnav3}</li>
                </ul>
            </nav>

            <div className="button-wrapper">
                <button>{btntext1}</button>
                <button>{btntext2}</button>
            </div>
        </header>
    )
}