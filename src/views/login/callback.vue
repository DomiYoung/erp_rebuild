<template></template>
<script>
import { mgr } from "@/utils/oidc";
import jwt_decode from "jwt-decode";
import { CookieLogout,ViewCoreOperations } from "@/api/identityApi";
import { logoutFn } from "@/utils/logout";

export default {
  name: "Callback",
  data() {
    return {};
  },
  created() {
    mgr
      .signinRedirectCallback()
      .then((user) => {
        localStorage.setItem("access_token", user.access_token);
        const jwtToken = jwt_decode(user.access_token);
        // 存储token信息
        const tokenObj = {
          expires_at: jwtToken.exp,
          refresh_token: user.refresh_token,
          loginIn: jwtToken.lid,
        };
        localStorage.setItem("tokenObj", JSON.stringify(tokenObj));

        let url = "";
        if (user.state) {
          url = user.state.includes("login")
            ? user.state.split("#")[0]
            : user.state;
        } else {
          url = `${window.location.origin}/#/?redirect=%2F`;
        }
        window.location.href = url;
      })
      .catch((e) => {
        if (window.location.href.includes("error=login_require")) {
          logoutFn();
        } else {
          const errorDetails = {
            message: e.message,
            stack: e.stack,
            name: e.name,
          };
          // 现在可以将 errorDetails 对象转换为字符串或直接作为API调用的参数
          const errorInfoForAPI = JSON.stringify(errorDetails);
          // 事件异常处理
          const status =
            errorDetails.message &&
            errorDetails.message.includes("exp is in the past");
          if (status) {
            this.$message({
              type: "error",
              message: '您的电脑时间与服务器不一致，请重置系统时间，具体操作可前往飞书，搜索IT服务台，输入"登录时间报错"，获取更多操作攻略。',
              duration: '5000'
            });
          }
          const params = {
            name: "oak回调页面", //事件名称
            category: "callback", //事件类别
            eventType: "Failure", //事件类型
            message: errorInfoForAPI, //事件信息
            url: `${window.location.origin}/callback`, //前端地址栏路由
            data: null, //事件详细信息
          };
          setTimeout(
            () => {
              ViewCoreOperations(params).finally(() => {
                CookieLogout().then(() => {
                  window.location.href = window.location.origin;
                });
              });
            },
            status ? 5000 : 0
          );
        }
      });
  },
};
</script>
