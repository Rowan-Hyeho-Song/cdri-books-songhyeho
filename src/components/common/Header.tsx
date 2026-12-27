import { Link, NavLink } from 'react-router'

export default function Header() {
  return (
    <header>
      <Link to="/">CERTICOS BOOKS</Link>
      <nav>
        <NavLink to="/">도서 검색</NavLink>
        <NavLink to="/favorites">내가 찜한 책</NavLink>
      </nav>
    </header>
  )
}
