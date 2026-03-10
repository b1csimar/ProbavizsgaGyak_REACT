import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"
import type { Pizza } from "../types/Pizza";
import apiClient, { baseURL } from "../api/apiClient";
import { toast } from "react-toastify";
import Col from "react-bootstrap/esm/Col";
import { Button, Card, Container, Row } from "react-bootstrap";

const AllPizza = () => {
    const navigate = useNavigate();
    const [pizzak, setPizza] = useState<Array<Pizza>>([])
    const [kosar, setKosar] = useState<Array<number>>(JSON.parse(localStorage.getItem("kosar") ?? "[]"))

    useEffect(() => {
        apiClient.get("/pizzak").then((response) => setPizza(response.data)).catch(() => toast.error("Sikertelen betöltés"))
    }, [])

    useEffect(() => {
        localStorage.setItem("kosar", JSON.stringify(kosar))
    }, [kosar])

    const generateCard = (p: Pizza) => {
        return(
            <Col>
                <Card style={{width: "18rem"}}>
                    <Card.Img variant="top" src={`${baseURL}/kepek/${p.imageUrl}`} width={300}/>
                    <Card.Body>
                        <Card.Title>{p.nev}</Card.Title>
                        <Card.Text>{p.leiras}</Card.Text>
                        <Button variant="primary" onClick={() => navigate(`/pizza/${p.id}`)}>Megtekintés</Button>
                        <Button variant="success" onClick={() => {
                            setKosar([...kosar, Number(p.id)])
                            toast.success("Sikeres hozzáadás")
                        }}>Hozzáadás</Button>
                    </Card.Body>
                </Card>
            </Col>
        )
    }

    return(
        <Container>
            <Row xs={"auto"} md={"auto"} className="g-4">
                {pizzak.map((i) => generateCard(i))}
            </Row>
        </Container>
    )
}
export default AllPizza