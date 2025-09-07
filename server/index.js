const PROTO_PATH = "./customers.proto";

const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const packageDefination = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  arrays: true,
});

const customerProto = grpc.loadPackageDefinition(packageDefination);

const server = new grpc.Server();

const customers = [
  {
    id: "ddsddsd",
    name: "Hello World",
    age: 32,
    address: "Pune",
  },
  {
    id: "fgfrgsdaf",
    name: "John Doe",
    age: 32,
    address: "Mumbai",
  },
  {
    id: "nhnfnyd",
    name: "Hitesh Verma",
    age: 32,
    address: "Delhi",
  },
];

server.addService(customerProto.CustomerService.service, {
  //call is like this in python
  getAll: (call, callback) => {
    callback(null, { customers });
  },
  get: (call, callback) => {},
  insert: (call, callback) => {
    const customer = call.request;
    customers.push(customer);
    callback(null, customer);
  },
  update: (call, callback) => {},
  remove: (call, callback) => {},
});

server.bindAsync(
  "127.0.0.1:30043",
  grpc.ServerCredentials.createInsecure(),
  (err, port) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log(`gRPC Server running at 127.0.0.1:${port}`);
  }
);
