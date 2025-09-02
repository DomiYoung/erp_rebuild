<template>
  <div>
    <el-row style="padding:20px 0 100px 0">
      <el-col :span="24">
        <el-card shadow="hover" v-loading="loading">
          <div slot="header" class="flex_between_center">
            <span>用户维护</span>
          </div>
          <el-row :gutter="30">
            <el-col :span="8">
              <el-card shadow="hover" v-loading="loading">
                <div slot="header" class="flex_between_center">
                  <span>用户维护</span>
                </div>
                <el-form :model="formdata" ref="ruleForm" label-width="130px">
                  <el-form-item label='用户姓名' prop='user_name'>
                    <el-input placeholder='用户姓名' v-trim v-model='formdata.user_name'></el-input>
                  </el-form-item>
                  <el-form-item label='登录ID' prop='login_id'>
                    <el-input placeholder='登录ID' v-trim v-model='formdata.login_id'></el-input>
                  </el-form-item>
                  <el-form-item label='密码' prop='login_pwd'>
                    <el-input placeholder='密码' v-trim v-model='formdata.login_pwd'></el-input>
                  </el-form-item>
                  <el-form-item label='外部人员' prop='is_external'>
                    <el-checkbox label='' v-trim v-model='formdata.is_external' true-label='1' false-label='0'></el-checkbox>
                  </el-form-item>
                  <el-form-item label='是否子账号' prop='login_account_type'>
                    <el-checkbox label='' v-trim v-model='formdata.login_account_type' :true-label='1' :false-label='0'></el-checkbox>
                  </el-form-item>
                  <el-form-item v-if="formdata.login_account_type=='1'" label='对应的主账号' prop='main_login_id'>
                    <el-select v-trim v-model='formdata.main_login_id' clearable filterable placeholder='对应的主账号'>
                      <el-option v-for="item in primaryUserList" :key="item.id" :label="item.user_name" :value="item.id">
                      </el-option>
                    </el-select>
                  </el-form-item>
                  <el-form-item label='账号使用截至日期' prop='expiry_date'>
                    <el-date-picker type="date" placeholder="账号使用截至日期" v-trim v-model="formdata.expiry_date" value-format="yyyy-MM-dd">
                    </el-date-picker>
                  </el-form-item>
                </el-form>
              </el-card>
              <el-card shadow="hover" v-loading="loading" style="margin:20px 0 0 0">
                <div slot="header" class="flex_between_center">
                  <span>店铺</span>
                </div>
                <el-col :span="24">
                  <el-tree v-if="shopList.length>0" :data="shopList" node-key="id" :highlight-current="true" name="店铺" :default-expand-all="false" show-checkbox :expand-on-click-node="false" :props="defaultProps1" :filter-node-method="filterNode" ref="tree1">
                    <span class="custom-tree-node" slot-scope="{ node, data }">
                      <span class="fz-s">{{ node.label }}</span>
                      <el-button v-if="data.parent!=='#'" type="text" icon="el-icon-view" size="mini" @click="() => update(data,'2')">
                        查看
                      </el-button>
                    </span>
                  </el-tree>
                </el-col>
              </el-card>
            </el-col>
            <el-col :span="8">
              <el-card shadow="hover" v-loading="loading">
                <div slot="header" class="flex_between_center">
                  <span>角色</span>
                </div>
                <el-col :span="24">
                  <el-tree v-if="roleList.length>0" :data="roleList" node-key="id" :highlight-current="true" name="角色" :default-expand-all="false" show-checkbox :expand-on-click-node="false" :props="defaultProps" :filter-node-method="filterNode" ref="tree">
                    <span class="custom-tree-node" slot-scope="{ node, data }">
                      <span class="fz-s">{{ node.label }}</span>
                    </span>
                  </el-tree>
                </el-col>
              </el-card>
            </el-col>
            <el-col :span="8">
              <el-card shadow="hover" v-loading="loading">
                <div slot="header" class="flex_between_center">
                  <span>品牌经理/助理价格体系品牌配置</span>
                </div>
                <el-col :span="24">
                  <el-tree v-if="brandList.length>0" :data="brandList" node-key="brand_code" :highlight-current="true" name="品牌" :default-expand-all="false" show-checkbox :expand-on-click-node="false" :props="defaultProps2" :filter-node-method="filterNode" ref="tree2">
                    <span class="custom-tree-node" slot-scope="{ node, data }">
                      <span class="fz-s">{{ node.label }}</span>
                      <el-button type="text" icon="el-icon-view" size="mini" @click="() => update(data,'3')">
                        查看
                      </el-button>
                    </span>
                  </el-tree>
                </el-col>
              </el-card>
            </el-col>
          </el-row>
          <div class="detail_bottom">
            <el-col :span="24" class="pd20_0 flex_center_center">
              <back :t="parent_t" link="userList" />
              <el-button v-if="checkPermissionByMeta('edit',this.$route.meta.page_functions)==='9'" style="margin: 0 0 0 30px;" type="primary" class="floatright" @click="submitForm('ruleForm')">提交</el-button>
            </el-col>
          </div>

        </el-card>
      </el-col>
    </el-row>
    <el-dialog title="查看拥有此权限用户" :visible.sync="dialogFormVisible" :append-to-body="true" width="80%">
      <el-checkbox-group v-trim v-model="checkedUsers">
        <el-checkbox v-for="item in userList" :label="item.id" :key="item.id" style="width:80px">{{item.user_name}}</el-checkbox>
      </el-checkbox-group>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <!-- <el-button type="primary" @click="submitApply('send')">保存</el-button> -->
      </div>
    </el-dialog>

  </div>
</template>
<script>
import {
  GetUserInfoById,
  SaveUser,
  GetRoleTree,
  GetShopTree,
  GetBrandTree,
  GetUserListByCondition
} from "@/api/system";
import { GetUserList } from "@/api/common";
// import { GetBrandList } from "@/api/product";
import waves from "@/directive/waves"; // Waves directive
import Back from "@/components/Back";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: "roleDetail",
  directives: { waves },
  components: { Back },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      id: 0,
      formdata: { is_external: "0" },
      type: "create", //操作类型
      parent_t: this.$route.query.parent_t,
      rules: {}, //表单规则
      listLoading: true,
      loading: true,
      functionlist: [],
      warehouselist: [],
      defaultProps: {
        children: "children",
        label: "text"
      },
      defaultProps1: {
        children: "children",
        label: "text"
      },
      supplier_flag: [
        { label: "coco", value: "3" },
        { label: "oak", value: "2" },
        { label: "poplar", value: "1" }
      ],
      listQuery: {
        page_size: 1500,
        page_no: 1
      }, //搜索条件
      checkedUsers: [],
      functionForm: {},
      dialogFormVisible: false,
      use_limit_flag: [
        { value: "-1", label: "不可见" },
        { value: "0", label: "只读" },
        { value: "9", label: "无限制" }
      ],
      roleList: [],
      shopList: [],
      brandList: [],
      userList: [],
      primaryUserList: [],
      userdata: {},
      type: "",
      defaultProps2: {
        children: "children",
        label: "brand_name"
      }
    };
  },
  async created() {
    // 获取信息
    await this.getInfo();
    if (this.$route.query.id) {
      this.id = this.$route.query.id;
      await this.getDetail();
    }
    this.loading = false;
  },
  methods: {
    checkPermissionByMeta,
    async getDetail() {
      await GetUserInfoById({ user_id: this.id }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.formdata = response.data.res_content;
          response.data.res_content.available_role_list.forEach(element => {
            element.id = element.role_code;
          });
          response.data.res_content.available_shop_list.forEach(element => {
            element.id = element.shop_no;
          });
          response.data.res_content.available_brand_list.forEach(element => {
            element.id = element.brand_code;
          });
          if (this.roleList.length > 0) {
            this.$refs.tree.setCheckedNodes(
              response.data.res_content.available_role_list
            );
          }
          if (this.shopList.length > 0) {
            this.$nextTick(() => {
              this.$refs.tree1.setCheckedNodes(
                response.data.res_content.available_shop_list
              );
            });
          }
          if (this.brandList.length > 0) {
            this.$refs.tree2.setCheckedNodes(
              response.data.res_content.available_brand_list
            );
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    async getInfo() {
      await GetRoleTree().then(response => {
        if (response.data.res_status_code == 0) {
          this.roleList = response.data.res_content;
          // if (this.$route.query.id) {
          //   this.getDetail();
          // }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      await GetShopTree().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
          // if (this.$route.query.id) {
          //   this.getDetail();
          // }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      await GetUserList().then(response => {
        if (response.data.res_status_code == 0) {
          this.primaryUserList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      await GetBrandTree().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content;
          // if (this.$route.query.id) {
          //   this.getDetail();
          // }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    filterNode(value, data) {
      if (!value) return true;
      return data.name.indexOf(value) !== -1;
    },
    // 保存
    submitForm(formName) {
      if (this.formdata.login_account_type == 1) {
        if (!this.formdata.main_login_id) {
          this.$message({
            type: "error",
            message: "请选择关联主账号"
          });
          return false;
        }
      }
      this.$refs[formName].validate(valid => {
        if (valid) {
          var roleCheckList = this.$refs.tree.getCheckedNodes();
          var availableChecklist = this.$refs.tree1.getCheckedNodes();
          var brandChecklist = this.$refs.tree2.getCheckedNodes();
          var available_role_list = [];
          var available_shop_list = [];
          var available_brand_list = [];
          roleCheckList.forEach(element => {
            var item = {};
            item.role_code = element.id;
            available_role_list.push(item);
          });
          availableChecklist.forEach(element => {
            if (element.parent !== "#") {
              var item = {};
              item.shop_no = element.id;
              available_shop_list.push(item);
            }
          });
          brandChecklist.forEach(element => {
            var item = {};
            item.brand_code = element.brand_code;
            available_brand_list.push(item);
          });
          this.formdata.available_role_list = available_role_list;
          this.formdata.available_shop_list = available_shop_list;
          this.formdata.available_brand_list = available_brand_list;
          this.formdata.id = this.id;
          SaveUser(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.$store.dispatch("delView", this.$route);
              this.$router.push({
                name: "userList",
                query: {
                  t: +new Date() //保证每次点击路由的query项都是不一样的，确保会重新刷新view
                }
              });
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    update(data, type) {
      this.userdata = Object.assign({}, data);
      this.dialogFormVisible = true;
      GetUserListByCondition({ key: this.userdata.id, type: type }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.userList = response.data.res_content;
            var checkeds = [];
            this.userList.forEach(element => {
              checkeds.push(element.id);
            });
            this.checkedUsers = checkeds;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    }
  }
};
//{"search":[{"type":"input","placeholder":"产品编号","model":"product_code ","isRequire":true},{"placeholder":"产品名称","type":"input","model":"product_name ","isRequire":true},{"placeholder":" 产品中文名","model":"product_chinese_name","type":"input","isRequire":true},{"placeholder":"批准文号","model":"approval_number","type":"input","isRequire":true},{"type":"select","placeholder":"品牌","model":"brand_code","data":"brandList","func":"GetBrandList","value":"brand_code","label":"brand_name","isRequire":true},{"type":"select","model":"responsible_man","placeholder":"责任人","func":"GetUserList","data":"userList","label":"user_name","value":"id","isRequire":true},{"placeholder":"预计拿证时间","model":"estimated_certificate_time","type":"datepicker","isRequire":false},{"placeholder":"包装是否已审核","type":"checkbox","model":"is_package_checked","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"配方是否已审核","model":"is_formula_checked","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"样品是否已送检 ","model":"is_sample_inspection","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"CFS是否已提供 ","model":"is_cfs_provided","true_label":"1","false_label":"0"},{"model":"is_gmp_provided","placeholder":"GMP是否已提供 ","type":"checkbox","true_label":"1","false_label":"0"},{"placeholder":"OEM协议是否已提供 ","model":"is_oem_protocal_provided","type":"checkbox","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"生产工艺是否已提供 ","model":"is_technology_provided","true_label":"1","false_label":"0"},{"placeholder":"产品规格书是否已提供 ","model":"is_specification_provided","type":"checkbox","true_label":"1","false_label":"0"},{"type":"input","placeholder":"备注","model":"remark"}],"table":[],"name":"cfdaDetail","file":"brand","saveport":"AddCfdaProgressTrack","getport":"","getparam":"","link":"cfdaList","title":"CFDA详情"}
</script>
<style scoped>
.demo-ruleForm {
  margin: 40px 0 0 0;
}
.upload_image {
  width: 50px;
  height: 50px;
}
</style>

