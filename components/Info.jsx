export default function Info() {
    return (
        <>
            <header>
                <div className="personal-photo"></div>
                <h1 className="my-name" >Ethar Alsamman</h1>
                <p className="job">Frontend Developer</p>
                <a className="website" href="/">My website</a>
                <div className="header-buttons">
                    <button className="email"><i className="fa-solid fa-envelope"></i>Email</button>
                    <button className="linkedin"><i className="fa-brands fa-linkedin"></i>LinkedIn</button>
                </div>
            </header>
        </>
    )
}