export default function Layout(props){

    const { children } = props

    const header = (
        <header>
        <h1 className= "text-gradient"> The Brogram</h1>
        <p><strong>The 30 Day Simple Workout Planner</strong></p>
        </header>

    )
    const footer = (
        <footer>
        <p>Built by <a href="https://www.aditya_06.nelify.app"
        target="_blank">aditya_06</a><br />Styled with <a 
        href="https://www.fantacss.aditya_06.com"
        target="_blank">FantaCSS</a></p>
        </footer>
    )
    return(
      
        <>
        {header}
        {children}
        {footer}
        </>
    )
}