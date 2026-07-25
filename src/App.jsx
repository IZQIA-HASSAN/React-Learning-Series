import { ThemeProvider } from "./context/ThemeContext.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";

function Layout({ children }) {
  return <div>{children}</div>;
}

function Panel({ children }) {
  return <div>{children}</div>;
}

export default function App() {
  return (
    <ThemeProvider>
      <Layout>
        <Panel>
          <ThemeToggle />
        </Panel>
      </Layout>
    </ThemeProvider>
  );
}