import http from "node:http";
import { getAllTeams, addTeam, getTeamById, deleteTeam, updateTeamById } from "./teams.js";
import { parse as parseUrl } from "node:url";

const PORT = Number(process.env.PORT) || 5000;

const sendJson = (res, statusCode, payload) => {
  res.writeHead(statusCode, { "content-type": "application/json" });
  if (payload === undefined) {
    res.end();
    return;
  }
  res.end(JSON.stringify(payload));
};

const parseJSONBody = (req) => {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
    req.on("error", reject);
  });
};

const parseTeamId = (pathname) => {
  const raw = pathname.split("/").pop();
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const server = http.createServer(async (req, res) => {
  const { pathname, query } = parseUrl(req.url, true);
  const { method } = req;
  console.log("pathname:", pathname);
  console.log("query:", query);
  console.log("Method:", method);

  try {
    if (pathname === "/api/v1/teams" && method === "GET") {
      const teams = getAllTeams();
      return sendJson(res, 200, { count: teams.length, data: teams });
    }

    if (pathname === "/api/v1/teams" && method === "POST") {
      const { tname, tl, members, email } = await parseJSONBody(req);
      if (!tname || !tl || !members) {
        return sendJson(res, 400, {
          error: "Team Name, Team Leader, or Members not defined",
        });
      }
      const team = addTeam(email ? { tname, tl, members, email } : { tname, tl, members });
      return sendJson(res, 201, { message: "Team registered successfully", data: team });
    }

    if (pathname.startsWith("/api/v1/teams/")) {
      const id = parseTeamId(pathname);
      if (id === null) {
        return sendJson(res, 400, { error: "Invalid team id" });
      }

      if (method === "GET") {
        const team = getTeamById(id);
        if (!team) {
          return sendJson(res, 404, { error: `Team with id: ${id} not found` });
        }
        return sendJson(res, 200, { message: "Team found", data: team });
      }

      if (method === "DELETE") {
        const team = getTeamById(id);
        if (!team) {
          return sendJson(res, 404, { error: `Team with id: ${id} not found` });
        }
        deleteTeam(id);
        return sendJson(res, 200, { message: "Team deleted successfully", data: team });
      }

      if (method === "PUT") {
        const oldTeam = getTeamById(id);
        if (!oldTeam) {
          return sendJson(res, 404, { error: `Team with id: ${id} not found` });
        }
        const { tname, tl, members, email } = await parseJSONBody(req);
        if (!tname || !tl || !members) {
          return sendJson(res, 400, {
            error: "Team Name, Team Leader, or Members not defined",
          });
        }
        const updatedTeam = updateTeamById(
          id,
          email ? { tname, tl, members, email } : { tname, tl, members }
        );
        return sendJson(res, 200, { message: "Team updated successfully", data: updatedTeam });
      }
    }

    return sendJson(res, 404, { error: "Not matching" });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return sendJson(res, 400, { error: "Malformed JSON body" });
    }
    return sendJson(res, 500, { error: "Internal server error" });
  }
});

server.listen(PORT, () => {
  console.log("SIH Server is running at", PORT);
});
