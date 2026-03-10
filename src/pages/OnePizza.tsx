import { useEffect, useState } from "react"
import type { Pizza } from "../types/Pizza"
import { useNavigate, useParams } from "react-router-dom"
import apiClient, { baseURL } from "../api/apiClient"
import { toast } from "react-toastify"
import { Button, Col, Container, Row } from "react-bootstrap"

const OnePizza = () => {
    const [pizza, setPizza] = useState<Pizza>()
    const {id} = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        apiClient.get(`/pizzak/${id}`).then((response) => setPizza(response.data)).catch(() => toast.error("Sikertelen betötlés"))
    }, [id])

    const deletePizza = () => {
        apiClient.delete(`/pizzak/${id}`).then(() =>{
            toast.success("Sikeres törlés")
            navigate("/")
        } ).catch(() => toast.error("Sikertelen törlés"))
    }

    return(
        <Container>
            {pizza ? (
                <Row>
                    <Col sm={8}>
                        <h1>{pizza.nev}</h1>
                        <h2>{pizza.leiras}</h2>

                        <Button variant="warning" onClick={() => navigate("/edit-pizza")}>Szerkesztés</Button>
                        <Button variant="danger" onClick={deletePizza}>Törlés</Button>
                    </Col>
                    <Col>
                        <img src={`${baseURL}/kepek/${pizza.imageUrl}`}/>
                    </Col>
                </Row>
            ) : (
                <h2>Pizza nem található</h2>
            )}
        </Container>    
    )
}
export default OnePizza