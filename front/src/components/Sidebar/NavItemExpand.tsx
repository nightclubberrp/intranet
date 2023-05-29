import { NavLink as NavLinkRRD, useLocation } from 'react-router-dom';
import { Collapse, Nav, NavItem, NavLink } from 'reactstrap';
import { useState } from 'react';

interface NavItemExpandProps {
  onClick(): any;
  title: string;
  icon?: string;
  active?: boolean;
  items: {
    icon?: string;
    activeLinks?: string[];
    link: string;
    name: string;
  }[];
}

export default function NavItemExpand({ active, onClick, title, icon, items }: NavItemExpandProps) {
  const [collapseOpen, setCollapseOpen] = useState(false);
  const location = useLocation();

  const toggleCollapse = () =>
    setCollapseOpen((data) => !data);

  return (
    <>
      <NavLink
        role="button"
        active={active && !collapseOpen}
        data-toggle="collapse"
        onClick={toggleCollapse}
        aria-expanded={collapseOpen}
      >
        {icon && <i className={icon}></i>}
        <span className="nav-link-text">{title}</span>
      </NavLink>
      {items && (
        <Collapse isOpen={collapseOpen}>
          <Nav>
            {items.map((item, i) => (
              <NavItem key={i}>
                <NavLink
                  to={item.link}
                  tag={NavLinkRRD}
                  onClick={() => onClick()}
                >
                  {item.icon && <i className={item.icon}></i>}
                  {item.name}
                </NavLink>
              </NavItem>
            ))}
          </Nav>
        </Collapse>
      )}
    </>
  );
};