import express from 'express';
import cors from 'cors';
import { config } from 'config/env';

const app = express();

app.use(express.json());
app.use(cors());

app.listen(config.port, (err) => {
  if (err) {
    return console.log(err);
  }

  console.log(`Server is running on port ${config.port}`);
});
