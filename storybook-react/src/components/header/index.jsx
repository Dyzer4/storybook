import './styles.css'

const Button1 = ({btncolor1, fontcolor1, btntext1}) => {
    const buttonStyle = {
        '--fontcolor1': fontcolor1,
        '--btncolor1': btncolor1
    }
    return (
        <button className='btn-header1' style={buttonStyle}>
            {btntext1}
        </button>
    )
}

const Button2 = ({btncolor2, fontcolor2, btntext2}) => {
    const buttonStyle = {
        '--fontcolor2': fontcolor2,
        '--btncolor2': btncolor2
    }
    return (
        <button className='btn-header2' style={buttonStyle}>
            {btntext2}
        </button>
    )
}

export function Header ({logo , itemnav1 , itemnav2 , itemnav3, btntext1, btntext2, fontcolor1, fontcolor2, btncolor1, btncolor2 , fontFamily}) {
    const headerStyle = {
    '--font': fontFamily
    }

    return (
        <header style={headerStyle}>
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
                <Button1 btncolor1={btncolor1} fontcolor1={fontcolor1} btntext1={btntext1} />
                <Button2 btncolor2={btncolor2} fontcolor2={fontcolor2} btntext2={btntext2} />
            </div>
        </header>
    )
}