import type { IncomingMessage, ServerResponse } from "http";
import { insertProduct, readProduct } from "../service/product.service";
import type { IProduct } from "../types/product.type";
import { parseBody } from "../utility/parseBody";
import { sendResponse } from "../utility/sendResponse";

export const productController = async (
  req: IncomingMessage,
  res: ServerResponse,
) => {
  // console.log("Request", req);
  const url = req.url;
  const method = req.method;

  const urlParts = url?.split("/");
  // console.log(urlParts);
  const id =
    urlParts && urlParts[1] === "products" ? Number(urlParts[2]) : null;
  // console.log("This is the actual id : ", id);
  // Get All Products
  if (url === "/products" && method === "GET") {
    // const products = [
    //   {
    //     id: 1,
    //     name: "Product - 1",
    //   },
    // ];

    // res.writeHead(200, { "content-type": "application/json" });
    // res.end(
    //   JSON.stringify({
    //     message: "Products retrieved successfully",
    //     data: products,
    //   }),
    // );
    try {
      const products = readProduct();
      return sendResponse(
        res,
        200,
        true,
        "Products retrieved successfully",
        products,
      );
    } catch (error) {
      return sendResponse(res, 500, false, "Something went wrong!", error);
    }
    // Get Single Product
  } else if (method === "GET" && id !== null) {
    try {
      const products = readProduct();
      const product = products.find((product: IProduct) => product.id === id);

      if (!product) {
        return sendResponse(res, 404, false, "Product not found!", null);
      }

      return sendResponse(
        res,
        200,
        true,
        "Product retrieved successfully",
        product,
      );
    } catch (error) {
      return sendResponse(res, 500, false, "Something went wrong!", error);
    }
  }

  // Created Product by Post Method
  // else if (method === "POST" && url === "/products") {
  //   const body = await parseBody(req);
  //   // console.log("Body", body);
  //   const products = readProduct();
  //   const newProduct = {
  //     id: Date.now(),
  //     ...body,
  //   };
  //   // console.log(newProduct);
  //   products.push(newProduct);
  //   // console.log(products);
  //   insertProduct(products);
  //   res.writeHead(200, { "content-type": "application/json" });
  //   res.end(
  //     JSON.stringify({
  //       message: "Products create successfully",
  //       data: newProduct,
  //     }),
  //   );
  // }
  else if (method === "POST" && url === "/products") {
    try {
      const body = await parseBody(req);
      const products = readProduct();

      const newProduct = {
        id: Date.now(),
        ...body,
      };

      products.push(newProduct);
      insertProduct(products);

      return sendResponse(
        res,
        201,
        true,
        "Product created successfully",
        newProduct,
      );
    } catch (error) {
      return sendResponse(res, 500, false, "Something went wrong!", error);
    }

    // else if (method === "PUT" && id !== null) {
    //   const body = await parseBody(req);
    //   const products = readProduct();

    //   const index = products.findIndex((product: IProduct) => product.id === id);
    //   // console.log(index);
    //   if (index < 0) {
    //     res.writeHead(404, { "content-type": "application/json" });
    //     return res.end(
    //       JSON.stringify({
    //         message: "Product not found!",
    //         data: null,
    //       }),
    //     );
    //   }
    //   // console.log(products[index]);
    //   products[index] = { id: products[index].id, ...body };

    //   insertProduct(products);

    //   res.writeHead(200, { "content-type": "application/json" });
    //   res.end(
    //     JSON.stringify({
    //       message: "Product updated successfully!",
    //       data: products[index],
    //     }),
    //   );
    // }
  } else if (method === "PUT" && id !== null) {
    try {
      const body = await parseBody(req);
      const products = readProduct();

      const index = products.findIndex(
        (product: IProduct) => product.id === id,
      );

      if (index < 0) {
        return sendResponse(res, 404, false, "Product not found!", null);
      }

      products[index] = {
        id: products[index].id,
        ...body,
      };

      insertProduct(products);

      return sendResponse(
        res,
        200,
        true,
        "Product updated successfully",
        products[index],
      );
    } catch (error) {
      return sendResponse(res, 500, false, "Something went wrong!", error);
    }
  }

  // else if (method === "DELETE" && id !== null) {
  //   const products = readProduct();

  //   const index = products.findIndex((product: IProduct) => product.id === id);

  //   // product not found
  //   if (index === -1) {
  //     res.writeHead(404, {
  //       "content-type": "application/json",
  //     });

  //     return res.end(
  //       JSON.stringify({
  //         message: "Product not found!",
  //         data: null,
  //       }),
  //     );
  //   }

  //   // delete product
  //   products.splice(index, 1);

  //   insertProduct(products);

  //   res.writeHead(200, {
  //     "content-type": "application/json",
  //   });

  //   res.end(
  //     JSON.stringify({
  //       message: "Product deleted successfully!",
  //       data: null,
  //     }),
  //   );
  // }
  else if (method === "DELETE" && id !== null) {
    try {
      const products = readProduct();
      const index = products.findIndex(
        (product: IProduct) => product.id === id,
      );
      // product not found
      if (index === -1) {
        return sendResponse(res, 404, false, "Product not found!", null);
      }
      // delete product
      products.splice(index, 1);
      insertProduct(products);
      return sendResponse(res, 200, true, "Product deleted successfully", null);
    } catch (error) {
      return sendResponse(res, 500, false, "Something went wrong!", error);
    }
  }
};
