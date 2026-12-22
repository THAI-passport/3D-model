// www.vywr.app: everything goes to the same address without www, for good
export default {
  fetch(request) {
    const u = new URL(request.url);
    return Response.redirect('https://vywr.app' + u.pathname + u.search, 301);
  },
};
