"""Phase-one public catalog stays closed until a product launch is approved."""


def test_product_catalog_is_empty_during_development(client):
    response = client.get("/api/v1/products")
    assert response.status_code == 200
    assert response.json() == {"products": []}


def test_prelaunch_product_slug_is_not_public(client):
    assert client.get("/api/v1/products/qra").status_code == 404
    assert client.get("/api/v1/products/company-updates").status_code == 404
