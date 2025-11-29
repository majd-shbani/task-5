import { Link, useLoaderData, useNavigate } from "react-router-dom";
import type { item } from "../interfaces";
import axios from "axios";
import { Button, Container, Form, Image, Pagination, Stack } from "react-bootstrap";
import { useState } from "react";
import './ListItems.css';


const ListItems = () => {
    const [searchTerm, setSearchTerm] = useState("")
    const navigate = useNavigate()
    const items = useLoaderData<Array<item>>()
    const [showConfirm, setShowConfirm] = useState(false)
    const [selectedId, setSelectedId] = useState<number | null>(null)
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 8;
    const deletItem = (id: number) => {
        setSelectedId(id)
        setShowConfirm(true)
    }
    const confirmDelete = () => {
        if (selectedId !== null) {
            axios.delete(`https://dashboard-i552.onrender.com/api/items/${selectedId}`, {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`,
                    "Accept": "application/json"
                }
            })
            .then(res => navigate("/dashboard"))
            .catch(err => console.log(err))
        }
        setShowConfirm(false)
        setSelectedId(null)
    }
    const indexOfLastItem = currentPage * itemsPerPage
    const indexOfFirstItem = indexOfLastItem - itemsPerPage
    const filteredItems = items.filter(i => i.name.toLowerCase().includes(searchTerm))
    const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem)
    const totalPages = Math.ceil(filteredItems.length / itemsPerPage)
    return (
        <Container fluid className="w-100 h-100 d-flex flex-column whiteSpacing listItem position-relative m-0">
            {showConfirm && 
                <Container fluid className="m-0 d-flex justify-content-center align-items-center windowContainer position-fixed start-0 top-0 vw-100 vh-100 m-0">
                    <Container className="d-flex flex-column justify-content-evenly align-items-center p-1 p-lg-4 rounded-4 window bg-white">
                        <p className="fw-semibold fS22 m-0">ARE YOU SURE YOU WANT TO DELETE THE PRODUCT?</p>
                        <Container className="d-flex justify-content-around px-2 px-lg-5 w-100 ">
                            <Button className="bGColor border-0 fS32 fw-medium windowButtonPadding" onClick={confirmDelete}>Yes</Button>
                            <Button className="bGColor border-0 fS32 fw-medium windowButtonPadding" onClick={() => setShowConfirm(false)}>No</Button>
                        </Container>
                    </Container>
                </Container>}
                <Container  className="position-relative p-0" style={{ maxWidth: "664px"}}>
                    <Form.Control type="search" placeholder="Search product by name" className="px-3 py-2 rounded-3 fS14 fw-regular mx-auto"  
                onChange={(e) => setSearchTerm(e.target.value.toLowerCase())} />
                <Image className="position-absolute end-0 top-50 translate-middle" src="/assets/icons/search.svg" ></Image>
                </Container>
            <Link to="/dashboard/additem" className="ms-auto mt-3 mt-xxl-5 mb-3 mb-xxl-5">
                <Button className="bGColor border-0 fS14 fw-medium px-3 py-2" variant="primary" type="submit">ADD NEW PRODUCT</Button>
            </Link>
            <Container fluid className="pt-xxl-3 h-100 p-0 d-grid m-0 itemsContainer gap-2 gap-xxl-4">
                {currentItems.map(item => {
                    return (
                        <Container className="item d-flex flex-column justify-content-center align-items-center w-100 position-relative px-2 px-xxl-4 py-1 py-xxl-2 rounded-4 overflow-hidden" 
                            style={{ boxShadow: '8px 8px 4px 0px #00000040', cursor: "pointer"  }} 
                            onClick={() => navigate(`/dashboard/showitem/${item.id}`)} key={item.id}>
                            <Image src={item.image_url} alt={item.name} className="w-100 rounded-2" onError={(e) => {
                                const target= e.target as HTMLImageElement
                                target.src="/assets/img/defaultItem.png"}} />
                            <Container className="position-absolute h-100 text-center top-50 start-50 translate-middle d-none show flex-column justify-content-center align-items-center">
                                <h2 className="mb-3 fw-medium fs-2 mx-auto">{item.name}</h2>
                                <Stack direction="horizontal" gap={2} className="mt-3 mx-auto">
                                    <Button className="bGColor rounded-1 border-0 px-2 px-xxl-3 py-1 py-xxl-2">
                                    <Link to={`/dashboard/edititem/${item.id}`} className="fS14 fw-medium text-white text-decoration-none" 
                                    onClick={(e) => e.stopPropagation()}>edit</Link>
                                    </Button>
                                    <Button className="fS14 fw-medium px-2 px-xxl-3 py-1 py-xxl-2 rounded-1 text-white border-0" style={{backgroundColor:"#FE0000"}}
                                    onClick={(e) => (e.stopPropagation(), deletItem(item.id))}>delete</Button>
                                </Stack>
                            </Container>
                        </Container>
                    )
                })}
            </Container>
            <Pagination className="m-0 mx-auto ">
                <Pagination.Prev className="me-1" onClick={() => setCurrentPage(currentPage > 1 ? currentPage - 1 : 1)} />
                {[...Array(totalPages)].map((_, index) => (
                    <Pagination.Item className="me-1 " key={index} active={index + 1 === currentPage} onClick={() => setCurrentPage(index + 1)}>
                    {index + 1}
                    </Pagination.Item>
                ))}
                <Pagination.Ellipsis />
                <Pagination.Item>{10}</Pagination.Item>
                <Pagination.Next onClick={() => setCurrentPage(currentPage < totalPages ? currentPage + 1 : totalPages)} />
                </Pagination>
        </Container>
    )
}

export default ListItems