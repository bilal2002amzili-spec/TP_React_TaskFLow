import styles from './Sidebar.module.css';

interface Project {
  id: string;
  name: string;
  color: string;
}

interface SidebarProps {
  projects: Project[];
  isOpen: boolean;
  onRename?: (project: Project) => void;
  onDelete?: (id: string) => void;
}

export default function Sidebar({ projects, isOpen, onRename, onDelete }: SidebarProps) {
  return (
    <aside className={`${styles.sidebar} ${isOpen ? styles.open : styles.closed}`}>
      <h2 className={styles.title}>Mes Projets</h2>
      <ul className={styles.list}>
        {projects.map((p) => (
          <li key={p.id} className={styles.row}>
            <div className={styles.item}>
              <span className={styles.dot} style={{ background: p.color }} />
              {p.name}
            </div>
            <div className={styles.actions}>
              {onRename && (
                <button className={styles.actionBtn} onClick={() => onRename(p)} title="Renommer">R</button>
              )}
              {onDelete && (
                <button className={styles.actionBtn} onClick={() => onDelete(p.id)} title="Supprimer">X</button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
