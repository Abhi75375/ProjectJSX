export function NavBar(){
    return(
        <>
        <nav className="bg-gray-900 text-white p-4 w-dvw position-fixed top-0">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-lg font-bold">MyApp</h1>
        <div className="space-x-4">
          <a href="#" className="hover:text-gray-300">Home</a>
          <a href="#" className="hover:text-gray-300">About</a>
          <a href="#" className="hover:text-gray-300">Contact</a>
        </div>
      </div>
    </nav>
    </>

    )
}
