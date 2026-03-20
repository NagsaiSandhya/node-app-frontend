import "./Header.css"
function Header(){
  return <div  className="header">
    <div><h1>My Store</h1></div>
    <div>
      <ul>
      <li>Home</li>
      <li>Cart</li>
      <li>Orders</li>
      <li>Login</li>
      <li>Logout</li>
      </ul>
    </div>
  </div>
}
export default Header