import { useState, type SyntheticEvent } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
// + useState, useAuth, api, handleSubmit (identique à LoginMUI)

export default function LoginBS() {
  const [state, setState] = useState<{ error?: string }>({});
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email || !password) {
      setState({ error: 'Email et mot de passe obligatoires' });
      return;
    }
    setState({ error: '' });
    // TODO: ajouter la logique d'authentification
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
      <Card style={{ maxWidth: 400, width: '100%' }}>
        <Card.Body>
          <Card.Title className="text-center" style={{ color: '#1B8C3E' }}>TaskFlow</Card.Title>
          
          {state.error && <Alert variant="danger">{state.error}</Alert>}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Control
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Control
                type="password"
                placeholder="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Form.Group>
            <Button type="submit" className="w-100" variant="success">
              Se connecter
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}