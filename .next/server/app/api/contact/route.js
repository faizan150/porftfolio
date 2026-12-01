"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/contact/route";
exports.ids = ["app/api/contact/route"];
exports.modules = {

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "async_hooks":
/*!******************************!*\
  !*** external "async_hooks" ***!
  \******************************/
/***/ ((module) => {

module.exports = require("async_hooks");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("crypto");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("stream");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("util");

/***/ }),

/***/ "node:stream":
/*!******************************!*\
  !*** external "node:stream" ***!
  \******************************/
/***/ ((module) => {

module.exports = require("node:stream");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fcontact%2Froute&page=%2Fapi%2Fcontact%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fcontact%2Froute.ts&appDir=C%3A%5CUsers%5CPMLS%5CDocuments%5Ccv%5CPortfolio%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CPMLS%5CDocuments%5Ccv%5CPortfolio&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fcontact%2Froute&page=%2Fapi%2Fcontact%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fcontact%2Froute.ts&appDir=C%3A%5CUsers%5CPMLS%5CDocuments%5Ccv%5CPortfolio%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CPMLS%5CDocuments%5Ccv%5CPortfolio&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   originalPathname: () => (/* binding */ originalPathname),\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   requestAsyncStorage: () => (/* binding */ requestAsyncStorage),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   staticGenerationAsyncStorage: () => (/* binding */ staticGenerationAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/future/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/future/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/future/route-kind */ \"(rsc)/./node_modules/next/dist/server/future/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var C_Users_PMLS_Documents_cv_Portfolio_src_app_api_contact_route_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./src/app/api/contact/route.ts */ \"(rsc)/./src/app/api/contact/route.ts\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/contact/route\",\n        pathname: \"/api/contact\",\n        filename: \"route\",\n        bundlePath: \"app/api/contact/route\"\n    },\n    resolvedPagePath: \"C:\\\\Users\\\\PMLS\\\\Documents\\\\cv\\\\Portfolio\\\\src\\\\app\\\\api\\\\contact\\\\route.ts\",\n    nextConfigOutput,\n    userland: C_Users_PMLS_Documents_cv_Portfolio_src_app_api_contact_route_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { requestAsyncStorage, staticGenerationAsyncStorage, serverHooks } = routeModule;\nconst originalPathname = \"/api/contact/route\";\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        serverHooks,\n        staticGenerationAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIuanM/bmFtZT1hcHAlMkZhcGklMkZjb250YWN0JTJGcm91dGUmcGFnZT0lMkZhcGklMkZjb250YWN0JTJGcm91dGUmYXBwUGF0aHM9JnBhZ2VQYXRoPXByaXZhdGUtbmV4dC1hcHAtZGlyJTJGYXBpJTJGY29udGFjdCUyRnJvdXRlLnRzJmFwcERpcj1DJTNBJTVDVXNlcnMlNUNQTUxTJTVDRG9jdW1lbnRzJTVDY3YlNUNQb3J0Zm9saW8lNUNzcmMlNUNhcHAmcGFnZUV4dGVuc2lvbnM9dHN4JnBhZ2VFeHRlbnNpb25zPXRzJnBhZ2VFeHRlbnNpb25zPWpzeCZwYWdlRXh0ZW5zaW9ucz1qcyZyb290RGlyPUMlM0ElNUNVc2VycyU1Q1BNTFMlNUNEb2N1bWVudHMlNUNjdiU1Q1BvcnRmb2xpbyZpc0Rldj10cnVlJnRzY29uZmlnUGF0aD10c2NvbmZpZy5qc29uJmJhc2VQYXRoPSZhc3NldFByZWZpeD0mbmV4dENvbmZpZ091dHB1dD0mcHJlZmVycmVkUmVnaW9uPSZtaWRkbGV3YXJlQ29uZmlnPWUzMCUzRCEiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7O0FBQXNHO0FBQ3ZDO0FBQ2M7QUFDMkI7QUFDeEc7QUFDQTtBQUNBO0FBQ0Esd0JBQXdCLGdIQUFtQjtBQUMzQztBQUNBLGNBQWMseUVBQVM7QUFDdkI7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBLFlBQVk7QUFDWixDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FBQ0EsUUFBUSxpRUFBaUU7QUFDekU7QUFDQTtBQUNBLFdBQVcsNEVBQVc7QUFDdEI7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUN1SDs7QUFFdkgiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9mYWl6YW4tbGFyYXZlbC1wb3J0Zm9saW8vP2IwYjIiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQXBwUm91dGVSb3V0ZU1vZHVsZSB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2Z1dHVyZS9yb3V0ZS1tb2R1bGVzL2FwcC1yb3V0ZS9tb2R1bGUuY29tcGlsZWRcIjtcbmltcG9ydCB7IFJvdXRlS2luZCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2Z1dHVyZS9yb3V0ZS1raW5kXCI7XG5pbXBvcnQgeyBwYXRjaEZldGNoIGFzIF9wYXRjaEZldGNoIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvbGliL3BhdGNoLWZldGNoXCI7XG5pbXBvcnQgKiBhcyB1c2VybGFuZCBmcm9tIFwiQzpcXFxcVXNlcnNcXFxcUE1MU1xcXFxEb2N1bWVudHNcXFxcY3ZcXFxcUG9ydGZvbGlvXFxcXHNyY1xcXFxhcHBcXFxcYXBpXFxcXGNvbnRhY3RcXFxccm91dGUudHNcIjtcbi8vIFdlIGluamVjdCB0aGUgbmV4dENvbmZpZ091dHB1dCBoZXJlIHNvIHRoYXQgd2UgY2FuIHVzZSB0aGVtIGluIHRoZSByb3V0ZVxuLy8gbW9kdWxlLlxuY29uc3QgbmV4dENvbmZpZ091dHB1dCA9IFwiXCJcbmNvbnN0IHJvdXRlTW9kdWxlID0gbmV3IEFwcFJvdXRlUm91dGVNb2R1bGUoe1xuICAgIGRlZmluaXRpb246IHtcbiAgICAgICAga2luZDogUm91dGVLaW5kLkFQUF9ST1VURSxcbiAgICAgICAgcGFnZTogXCIvYXBpL2NvbnRhY3Qvcm91dGVcIixcbiAgICAgICAgcGF0aG5hbWU6IFwiL2FwaS9jb250YWN0XCIsXG4gICAgICAgIGZpbGVuYW1lOiBcInJvdXRlXCIsXG4gICAgICAgIGJ1bmRsZVBhdGg6IFwiYXBwL2FwaS9jb250YWN0L3JvdXRlXCJcbiAgICB9LFxuICAgIHJlc29sdmVkUGFnZVBhdGg6IFwiQzpcXFxcVXNlcnNcXFxcUE1MU1xcXFxEb2N1bWVudHNcXFxcY3ZcXFxcUG9ydGZvbGlvXFxcXHNyY1xcXFxhcHBcXFxcYXBpXFxcXGNvbnRhY3RcXFxccm91dGUudHNcIixcbiAgICBuZXh0Q29uZmlnT3V0cHV0LFxuICAgIHVzZXJsYW5kXG59KTtcbi8vIFB1bGwgb3V0IHRoZSBleHBvcnRzIHRoYXQgd2UgbmVlZCB0byBleHBvc2UgZnJvbSB0aGUgbW9kdWxlLiBUaGlzIHNob3VsZFxuLy8gYmUgZWxpbWluYXRlZCB3aGVuIHdlJ3ZlIG1vdmVkIHRoZSBvdGhlciByb3V0ZXMgdG8gdGhlIG5ldyBmb3JtYXQuIFRoZXNlXG4vLyBhcmUgdXNlZCB0byBob29rIGludG8gdGhlIHJvdXRlLlxuY29uc3QgeyByZXF1ZXN0QXN5bmNTdG9yYWdlLCBzdGF0aWNHZW5lcmF0aW9uQXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcyB9ID0gcm91dGVNb2R1bGU7XG5jb25zdCBvcmlnaW5hbFBhdGhuYW1lID0gXCIvYXBpL2NvbnRhY3Qvcm91dGVcIjtcbmZ1bmN0aW9uIHBhdGNoRmV0Y2goKSB7XG4gICAgcmV0dXJuIF9wYXRjaEZldGNoKHtcbiAgICAgICAgc2VydmVySG9va3MsXG4gICAgICAgIHN0YXRpY0dlbmVyYXRpb25Bc3luY1N0b3JhZ2VcbiAgICB9KTtcbn1cbmV4cG9ydCB7IHJvdXRlTW9kdWxlLCByZXF1ZXN0QXN5bmNTdG9yYWdlLCBzdGF0aWNHZW5lcmF0aW9uQXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcywgb3JpZ2luYWxQYXRobmFtZSwgcGF0Y2hGZXRjaCwgIH07XG5cbi8vIyBzb3VyY2VNYXBwaW5nVVJMPWFwcC1yb3V0ZS5qcy5tYXAiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fcontact%2Froute&page=%2Fapi%2Fcontact%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fcontact%2Froute.ts&appDir=C%3A%5CUsers%5CPMLS%5CDocuments%5Ccv%5CPortfolio%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CPMLS%5CDocuments%5Ccv%5CPortfolio&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./src/app/api/contact/route.ts":
/*!**************************************!*\
  !*** ./src/app/api/contact/route.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   POST: () => (/* binding */ POST)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var zod__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! zod */ \"(rsc)/./node_modules/zod/lib/index.mjs\");\n/* harmony import */ var resend__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! resend */ \"(rsc)/./node_modules/resend/dist/index.mjs\");\n\n\n\nconst schema = zod__WEBPACK_IMPORTED_MODULE_2__.z.object({\n    name: zod__WEBPACK_IMPORTED_MODULE_2__.z.string().trim().min(2).max(80),\n    email: zod__WEBPACK_IMPORTED_MODULE_2__.z.string().email().max(160),\n    subject: zod__WEBPACK_IMPORTED_MODULE_2__.z.string().trim().min(2).max(160),\n    inquiryType: zod__WEBPACK_IMPORTED_MODULE_2__.z.string().max(80),\n    message: zod__WEBPACK_IMPORTED_MODULE_2__.z.string().trim().min(10).max(5000),\n    website: zod__WEBPACK_IMPORTED_MODULE_2__.z.string().optional()\n});\nasync function POST(req) {\n    try {\n        const parsed = schema.safeParse(await req.json());\n        if (!parsed.success) return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: \"Please check the form fields and try again.\"\n        }, {\n            status: 400\n        });\n        const data = parsed.data;\n        if (data.website) return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            message: \"Thanks.\"\n        });\n        if (!process.env.RESEND_API_KEY || !process.env.CONTACT_FROM_EMAIL || !process.env.CONTACT_EMAIL) return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: \"The contact form is not configured yet. Please email faizi12570@gmail.com directly.\"\n        }, {\n            status: 503\n        });\n        const resend = new resend__WEBPACK_IMPORTED_MODULE_1__.Resend(process.env.RESEND_API_KEY);\n        const result = await resend.emails.send({\n            from: process.env.CONTACT_FROM_EMAIL,\n            to: process.env.CONTACT_EMAIL,\n            replyTo: data.email,\n            subject: `[Portfolio] ${data.subject}`,\n            text: `Name: ${data.name}\\nEmail: ${data.email}\\nInquiry: ${data.inquiryType}\\n\\n${data.message}\\n\\nSubmitted: ${new Date().toISOString()}`\n        });\n        if (result.error) return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: \"Unable to send your message right now. Please email me directly.\"\n        }, {\n            status: 502\n        });\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            message: \"Thanks — I will get back to you soon.\"\n        });\n    } catch  {\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: \"Unable to process your message right now.\"\n        }, {\n            status: 500\n        });\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9zcmMvYXBwL2FwaS9jb250YWN0L3JvdXRlLnRzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBMkM7QUFDbkI7QUFDUTtBQUNoQyxNQUFNRyxTQUFTRixrQ0FBQ0EsQ0FBQ0csTUFBTSxDQUFDO0lBQUVDLE1BQU1KLGtDQUFDQSxDQUFDSyxNQUFNLEdBQUdDLElBQUksR0FBR0MsR0FBRyxDQUFDLEdBQUdDLEdBQUcsQ0FBQztJQUFLQyxPQUFPVCxrQ0FBQ0EsQ0FBQ0ssTUFBTSxHQUFHSSxLQUFLLEdBQUdELEdBQUcsQ0FBQztJQUFNRSxTQUFTVixrQ0FBQ0EsQ0FBQ0ssTUFBTSxHQUFHQyxJQUFJLEdBQUdDLEdBQUcsQ0FBQyxHQUFHQyxHQUFHLENBQUM7SUFBTUcsYUFBYVgsa0NBQUNBLENBQUNLLE1BQU0sR0FBR0csR0FBRyxDQUFDO0lBQUtJLFNBQVNaLGtDQUFDQSxDQUFDSyxNQUFNLEdBQUdDLElBQUksR0FBR0MsR0FBRyxDQUFDLElBQUlDLEdBQUcsQ0FBQztJQUFPSyxTQUFTYixrQ0FBQ0EsQ0FBQ0ssTUFBTSxHQUFHUyxRQUFRO0FBQUc7QUFDelAsZUFBZUMsS0FBS0MsR0FBWTtJQUFJLElBQUk7UUFBRSxNQUFNQyxTQUFTZixPQUFPZ0IsU0FBUyxDQUFDLE1BQU1GLElBQUlHLElBQUk7UUFBSyxJQUFJLENBQUNGLE9BQU9HLE9BQU8sRUFBRSxPQUFPckIscURBQVlBLENBQUNvQixJQUFJLENBQUM7WUFBRUUsT0FBTztRQUE4QyxHQUFHO1lBQUVDLFFBQVE7UUFBSTtRQUFJLE1BQU1DLE9BQU9OLE9BQU9NLElBQUk7UUFBRSxJQUFJQSxLQUFLVixPQUFPLEVBQUUsT0FBT2QscURBQVlBLENBQUNvQixJQUFJLENBQUM7WUFBRVAsU0FBUztRQUFVO1FBQUksSUFBSSxDQUFDWSxRQUFRQyxHQUFHLENBQUNDLGNBQWMsSUFBSSxDQUFDRixRQUFRQyxHQUFHLENBQUNFLGtCQUFrQixJQUFJLENBQUNILFFBQVFDLEdBQUcsQ0FBQ0csYUFBYSxFQUFFLE9BQU83QixxREFBWUEsQ0FBQ29CLElBQUksQ0FBQztZQUFFRSxPQUFPO1FBQXNGLEdBQUc7WUFBRUMsUUFBUTtRQUFJO1FBQUksTUFBTU8sU0FBUyxJQUFJNUIsMENBQU1BLENBQUN1QixRQUFRQyxHQUFHLENBQUNDLGNBQWM7UUFBRyxNQUFNSSxTQUFTLE1BQU1ELE9BQU9FLE1BQU0sQ0FBQ0MsSUFBSSxDQUFDO1lBQUVDLE1BQU1ULFFBQVFDLEdBQUcsQ0FBQ0Usa0JBQWtCO1lBQUVPLElBQUlWLFFBQVFDLEdBQUcsQ0FBQ0csYUFBYTtZQUFFTyxTQUFTWixLQUFLZCxLQUFLO1lBQUVDLFNBQVMsQ0FBQyxZQUFZLEVBQUVhLEtBQUtiLE9BQU8sQ0FBQyxDQUFDO1lBQUUwQixNQUFNLENBQUMsTUFBTSxFQUFFYixLQUFLbkIsSUFBSSxDQUFDLFNBQVMsRUFBRW1CLEtBQUtkLEtBQUssQ0FBQyxXQUFXLEVBQUVjLEtBQUtaLFdBQVcsQ0FBQyxJQUFJLEVBQUVZLEtBQUtYLE9BQU8sQ0FBQyxlQUFlLEVBQUUsSUFBSXlCLE9BQU9DLFdBQVcsR0FBRyxDQUFDO1FBQUM7UUFBSSxJQUFJUixPQUFPVCxLQUFLLEVBQUUsT0FBT3RCLHFEQUFZQSxDQUFDb0IsSUFBSSxDQUFDO1lBQUVFLE9BQU87UUFBbUUsR0FBRztZQUFFQyxRQUFRO1FBQUk7UUFBSSxPQUFPdkIscURBQVlBLENBQUNvQixJQUFJLENBQUM7WUFBRVAsU0FBUztRQUF3QztJQUFJLEVBQUUsT0FBTTtRQUFFLE9BQU9iLHFEQUFZQSxDQUFDb0IsSUFBSSxDQUFDO1lBQUVFLE9BQU87UUFBNEMsR0FBRztZQUFFQyxRQUFRO1FBQUk7SUFBSTtBQUFFIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZmFpemFuLWxhcmF2ZWwtcG9ydGZvbGlvLy4vc3JjL2FwcC9hcGkvY29udGFjdC9yb3V0ZS50cz8wMjBhIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IE5leHRSZXNwb25zZSB9IGZyb20gJ25leHQvc2VydmVyJztcbmltcG9ydCB7IHogfSBmcm9tICd6b2QnO1xuaW1wb3J0IHsgUmVzZW5kIH0gZnJvbSAncmVzZW5kJztcbmNvbnN0IHNjaGVtYSA9IHoub2JqZWN0KHsgbmFtZTogei5zdHJpbmcoKS50cmltKCkubWluKDIpLm1heCg4MCksIGVtYWlsOiB6LnN0cmluZygpLmVtYWlsKCkubWF4KDE2MCksIHN1YmplY3Q6IHouc3RyaW5nKCkudHJpbSgpLm1pbigyKS5tYXgoMTYwKSwgaW5xdWlyeVR5cGU6IHouc3RyaW5nKCkubWF4KDgwKSwgbWVzc2FnZTogei5zdHJpbmcoKS50cmltKCkubWluKDEwKS5tYXgoNTAwMCksIHdlYnNpdGU6IHouc3RyaW5nKCkub3B0aW9uYWwoKSB9KTtcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBQT1NUKHJlcTogUmVxdWVzdCkgeyB0cnkgeyBjb25zdCBwYXJzZWQgPSBzY2hlbWEuc2FmZVBhcnNlKGF3YWl0IHJlcS5qc29uKCkpOyBpZiAoIXBhcnNlZC5zdWNjZXNzKSByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBlcnJvcjogJ1BsZWFzZSBjaGVjayB0aGUgZm9ybSBmaWVsZHMgYW5kIHRyeSBhZ2Fpbi4nIH0sIHsgc3RhdHVzOiA0MDAgfSk7IGNvbnN0IGRhdGEgPSBwYXJzZWQuZGF0YTsgaWYgKGRhdGEud2Vic2l0ZSkgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgbWVzc2FnZTogJ1RoYW5rcy4nIH0pOyBpZiAoIXByb2Nlc3MuZW52LlJFU0VORF9BUElfS0VZIHx8ICFwcm9jZXNzLmVudi5DT05UQUNUX0ZST01fRU1BSUwgfHwgIXByb2Nlc3MuZW52LkNPTlRBQ1RfRU1BSUwpIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IGVycm9yOiAnVGhlIGNvbnRhY3QgZm9ybSBpcyBub3QgY29uZmlndXJlZCB5ZXQuIFBsZWFzZSBlbWFpbCBmYWl6aTEyNTcwQGdtYWlsLmNvbSBkaXJlY3RseS4nIH0sIHsgc3RhdHVzOiA1MDMgfSk7IGNvbnN0IHJlc2VuZCA9IG5ldyBSZXNlbmQocHJvY2Vzcy5lbnYuUkVTRU5EX0FQSV9LRVkpOyBjb25zdCByZXN1bHQgPSBhd2FpdCByZXNlbmQuZW1haWxzLnNlbmQoeyBmcm9tOiBwcm9jZXNzLmVudi5DT05UQUNUX0ZST01fRU1BSUwsIHRvOiBwcm9jZXNzLmVudi5DT05UQUNUX0VNQUlMLCByZXBseVRvOiBkYXRhLmVtYWlsLCBzdWJqZWN0OiBgW1BvcnRmb2xpb10gJHtkYXRhLnN1YmplY3R9YCwgdGV4dDogYE5hbWU6ICR7ZGF0YS5uYW1lfVxcbkVtYWlsOiAke2RhdGEuZW1haWx9XFxuSW5xdWlyeTogJHtkYXRhLmlucXVpcnlUeXBlfVxcblxcbiR7ZGF0YS5tZXNzYWdlfVxcblxcblN1Ym1pdHRlZDogJHtuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCl9YCB9KTsgaWYgKHJlc3VsdC5lcnJvcikgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgZXJyb3I6ICdVbmFibGUgdG8gc2VuZCB5b3VyIG1lc3NhZ2UgcmlnaHQgbm93LiBQbGVhc2UgZW1haWwgbWUgZGlyZWN0bHkuJyB9LCB7IHN0YXR1czogNTAyIH0pOyByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBtZXNzYWdlOiAnVGhhbmtzIOKAlCBJIHdpbGwgZ2V0IGJhY2sgdG8geW91IHNvb24uJyB9KTsgfSBjYXRjaCB7IHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IGVycm9yOiAnVW5hYmxlIHRvIHByb2Nlc3MgeW91ciBtZXNzYWdlIHJpZ2h0IG5vdy4nIH0sIHsgc3RhdHVzOiA1MDAgfSk7IH0gfVxuIl0sIm5hbWVzIjpbIk5leHRSZXNwb25zZSIsInoiLCJSZXNlbmQiLCJzY2hlbWEiLCJvYmplY3QiLCJuYW1lIiwic3RyaW5nIiwidHJpbSIsIm1pbiIsIm1heCIsImVtYWlsIiwic3ViamVjdCIsImlucXVpcnlUeXBlIiwibWVzc2FnZSIsIndlYnNpdGUiLCJvcHRpb25hbCIsIlBPU1QiLCJyZXEiLCJwYXJzZWQiLCJzYWZlUGFyc2UiLCJqc29uIiwic3VjY2VzcyIsImVycm9yIiwic3RhdHVzIiwiZGF0YSIsInByb2Nlc3MiLCJlbnYiLCJSRVNFTkRfQVBJX0tFWSIsIkNPTlRBQ1RfRlJPTV9FTUFJTCIsIkNPTlRBQ1RfRU1BSUwiLCJyZXNlbmQiLCJyZXN1bHQiLCJlbWFpbHMiLCJzZW5kIiwiZnJvbSIsInRvIiwicmVwbHlUbyIsInRleHQiLCJEYXRlIiwidG9JU09TdHJpbmciXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./src/app/api/contact/route.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/zod","vendor-chunks/resend"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fcontact%2Froute&page=%2Fapi%2Fcontact%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fcontact%2Froute.ts&appDir=C%3A%5CUsers%5CPMLS%5CDocuments%5Ccv%5CPortfolio%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CPMLS%5CDocuments%5Ccv%5CPortfolio&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();