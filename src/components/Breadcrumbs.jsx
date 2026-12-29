import { Link } from 'react-router-dom';

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav className="breadcrumbs wrap" aria-label="Breadcrumb">
      <ol><li><Link to="/">Home</Link></li>{items.map((item, index) => <li key={`${item.label}-${index}`} aria-current={index === items.length - 1 ? 'page' : undefined}>{item.path && index !== items.length - 1 ? <Link to={item.path}>{item.label}</Link> : <span>{item.label}</span>}</li>)}</ol>
    </nav>
  );
}
