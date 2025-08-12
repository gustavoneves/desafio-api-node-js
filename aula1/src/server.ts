import fastify from "fastify";
import crypto from "node:crypto";

const server = fastify( { 
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true
      }
    }
  } 
});

const courses = [
  { id: '1', title: "Curso 1"},
  { id: '2', title: "Curso 2"},
  { id: '3', title: "Curso 3"}
] 

type Params = {
  id: string
}

type Body = {
  id: string,
  title: string
}

server.listen({ port: 3333 }).then(() => {
  console.log("Http server running");
})

server.get('/courses', () => {
  return { courses };
});

server.get('/courses/:id', (request, response) => {
  const params = request.params as Params;
  const courseId = params.id;
  const course = courses.find(p => p.id === courseId);
  if(course){
      return { course };
  }
  return response.status(404).send();
});


server.post('/courses', (request, response) => {
  const body = request.body as Body;
  const courseTitle = body.title;
  const courseId = crypto.randomUUID();

  if(!courseTitle){
    return response.status(400).send({ message: "Titulo obrigatorio"})
  }
  courses.push({ id: courseId, title: courseTitle});
  return response.status(201).send({ courseId });
});
