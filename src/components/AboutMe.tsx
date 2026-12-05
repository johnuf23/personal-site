export default function AboutMe(){
    return(
        <>
        <section className="about-me">
            <h2>About Me</h2>
            <img
                className="profile-img"
                src="/images/profile.jpg"
                alt="John Ficek"
            />
            <p className="description">
                Hello! I am a Software Development student obtaining my Master's at Boston University.
                I enjoy learning about game development, frontend web development, and managing databases.
                <p></p>
                In my free time I'm developing a 3D (American) football medieval-fantasy RPG in the Unity Engine.
                When I'm not programming, I love photography, basketball, reading, and playing electric guitar.
                <p></p>
                Please feel free to explore some of my past and current projects in the Projects cards below!
            </p>
        </section>
        </>
    )
}