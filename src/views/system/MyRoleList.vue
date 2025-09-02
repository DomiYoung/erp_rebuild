<template>
  <div>
    <el-row style="padding:20px 20px 100px 20px">
      <el-col :span="24">
        <el-card shadow="hover" v-loading="loading">
          <div slot="header">
            <el-tabs v-model="activeName" @tab-click="handleClickTab">
              <el-tab-pane label="我的权限" name="myRole"></el-tab-pane>
              <el-tab-pane label="用户岗位角色申请列表" name="userPermissionList"></el-tab-pane>
              <el-tab-pane label="岗位角色权限申请列表" name="rolePermissionList"></el-tab-pane>
            </el-tabs>
          </div>
          <div v-if="activeName==='myRole'">
            <el-tag v-for="(item,index) in roleList" :key="index" type="primary" class="cp" style="margin:0 20px 0 0" size="large" @click="handleDetail(item.role_code,item.role_name)">{{item.role_name}}</el-tag>
          </div>

          <div v-if="activeName==='userPermissionList'">
            <el-row class="btn-area">
              <el-button type="primary" class="primary-btn" round @click="addUser()">新增用户申请</el-button>
              <el-button class="right-btn primary-btn" round type="primary" @click="editUser()">用户权限变更申请</el-button>
            </el-row>
            <CommonTable ref="commonTable" :total="role_total" :list="roleApplyList" :field-conf="role_field_conf" :list-loading="listLoading" height="72vh" @refresh="refresh" @rightMenuOperation="rightMenuOperation">

            </CommonTable>
            <Contextmenu ref="menu">
              <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-document" @click.native="toUserRoleDetail(activeTableRow)">
                  <span>查看</span>
                </el-dropdown-item>
              </div>
            </Contextmenu>
          </div>
          <div v-if="activeName==='rolePermissionList'">
            <el-row class="btn-area">
              <el-button type="primary" class="primary-btn" round @click="addRolePermission">角色权限变更申请</el-button>
            </el-row>

            <CommonTable ref="commonTable" :total="ps_total" :list="psApplyList" :field-conf="ps_field_conf" :list-loading="psListLoading" height="72vh" @refresh="refreshPermission" @rightMenuOperation="rightMenuOperationPermission">

            </CommonTable>
            <Contextmenu ref="menuPermission">
              <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-document" @click.native="rolePermissionDetail(activeTableRow)">
                  <span>查看</span>
                </el-dropdown-item>
              </div>
            </Contextmenu>
          </div>
        </el-card>
        <el-dialog :title="'权限——'+listQuery.role_name" :visible.sync="dialogFormVisible" :append-to-body="true" width="95%">
          <div :style="{height:height-100+'px','overflow-y':'auto'}">
            <el-row :gutter="20">
              <el-col :span="8">
                <el-card shadow="hover" v-loading="loading">
                  <div slot="header" class="flex_between_center">
                    <span>可用仓库</span>
                  </div>
                  <el-tree :data="userfunctionlist.available_warehouse_list" node-key="warehouse_no" :highlight-current="true" name="仓库" :default-expand-all="true" :expand-on-click-node="false" :props="defaultProps1" ref="warehouseTree">
                    <span class="custom-tree-node" slot-scope="{ node, data }">
                      <span class="fz-s">{{ node.label }}</span>
                      <span>
                      </span>
                    </span>
                  </el-tree>
                </el-card>
              </el-col>
              <el-col :span="8">
                <el-card shadow="hover" v-loading="loading">
                  <div slot="header" class="flex_between_center">
                    <span>可用价格</span>
                  </div>
                  <el-tree :data="userfunctionlist.available_price_list" node-key="price_type" :highlight-current="true" name="价格" :default-expand-all="true" :expand-on-click-node="false" :props="defaultProps2" ref="priceTree">
                    <span class="custom-tree-node" slot-scope="{ node, data }">
                      <span class="fz-s">{{ node.label }}</span>
                    </span>
                  </el-tree>
                </el-card>
              </el-col>
              <el-col :span="8">
                <el-card shadow="hover" v-loading="loading">
                  <div slot="header" class="flex_between_center">
                    <span>角色权限</span>
                  </div>
                  <el-col :span="24">
                    <el-tree v-if="functionlist.length>0" :data="functionlist" node-key="id" :highlight-current="true" name="公司架构" :default-expand-all="false" :expand-on-click-node="true" :props="defaultProps" ref="tree">
                      <span class="custom-tree-node" slot-scope="{ node, data }">
                        <span class="fz-s">{{ node.label }}</span>
                        <span class="fz-s" v-if="data.use_limit_flag=='-1'&&data.levle==2">(不可见)</span>
                        <span class="fz-s" v-if="data.use_limit_flag=='0'&&data.levle==2">(只读)</span>
                        <span class="fz-s" v-if="data.use_limit_flag=='9'&&data.levle==2">(无限制)</span>
                      </span>
                    </el-tree>
                  </el-col>
                </el-card>
              </el-col>
            </el-row>
          </div>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogFormVisible = false">关闭</el-button>
          </div>
        </el-dialog>
      </el-col>
    </el-row>
  </div>
</template>
<script>
import {
  GetAllFunctions,
  GetRoleInfoByCode,
  GetRoleList,
  GetPermissionApplyBillList
} from '@/api/system'
import { GetStockInDetailsList } from '@/api/bhStockControl/ASNWarehousingDetailList'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import Back from '@/components/Back'
import { parseTime } from '@/utils/index'
export default {
  name: 'myRoleList',
  directives: { waves },
  components: { Back, Contextmenu, CommonTable },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      id: '',
      formdata: {},
      listQuery: {
        supplier_flag: '',
        role_code: ''
      }, //搜索条件
      functionlist: [],
      roleList: [],
      roleApplyList: [],
      role_total: 0,
      role_field_conf: {},
      userfunctionlist: {},
      loading: false,
      dialogFormVisible: false,
      defaultProps: {
        children: 'children',
        label: 'function_name'
      },
      defaultProps1: {
        children: 'children',
        label: 'warehouse_name'
      },
      defaultProps2: {
        children: 'children',
        label: 'price_name'
      },
      activeName: 'myRole',
      list: [],
      total: 0,
      fieldConf: {},
      //角色全新啊列表
      psListLoading: false,
      ps_total: 0,
      psApplyList: [],
      ps_field_conf: {}
    }
  },
  created() {
    //
    this.initTab()

    // 获取信息
    this.getInfo()
    this.getDetail()
    this.getList()
    this.loading = false
  },
  methods: {
    parseTime,
    initTab() {
      const { refreshType = '' } = this.$route.query
      if (refreshType) {
        this.activeName = refreshType
      }
      this.handleClickTab()
    },

    refresh(data) {
      this.getUserPermissionApplyList(data)
      this.$emit('refresh', data)
    },
    refreshPermission(data) {
      this.getUserRolePermissionList(data)
      this.$emit('refresh', data)
    },
    handleClickTab(tab, event) {
      if (this.activeName === 'userPermissionList') {
        this.getUserPermissionApplyList()
      }
      if (this.activeName === 'rolePermissionList') {
        this.getUserRolePermissionList()
      }
    },
    //新增用户申请
    addUser() {
      this.$router.push({
        path: '/system/userDetailPermission',
        query: {
          type: 'addUser',
          apply_category: 1,
          backPath: this.$route.path,
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    // 新增用户角色权限变更申请
    editUser() {
      this.$router.push({
        path: '/system/userDetailPermission',
        query: {
          type: 'editUser',
          apply_category: 2,
          backPath: this.$route.path,
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    //编辑用户角色权限变更申请
    editUserChangePermission() {
      this.$router.push({
        path: '/system/userDetailPermission',
        query: {
          type: 'editUserChangePermission',
          backPath: this.$route.path,
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    //新增用户角色权限变更申请
    addRolePermission() {
      this.$router.push({
        path: '/system/rolePermissionDetail',
        query: {
          type: 'addRolePermission',
          apply_category: 3,
          backPath: this.$route.path,
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    //查看用户角色权限变更详情
    rolePermissionDetail(row) {
      const { id } = row
      this.$router.push({
        path: '/system/rolePermissionDetail',
        query: {
          id,
          type: 'rolePermissionDetail',
          backPath: this.$route.path,
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },

    // 查看用户申请
    toUserRoleDetail(row) {
      const { apply_category, id } = row
      if (apply_category === 1) {
        //新增用户申请
        this.$router.push({
          path: '/system/userDetailPermission',
          query: {
            id,
            type: 'newUserPermissionDetail',
            apply_category,
            backPath: this.$route.path,
            t: +new Date(),
            parent_t: +new Date()
          }
        })
      } else {
        //用户变更申请
        this.$router.push({
          path: '/system/userDetailPermission',
          query: {
            id,
            apply_category,
            type: 'userChangePermissionDetail',
            backPath: this.$route.path,
            t: +new Date(),
            parent_t: +new Date()
          }
        })
      }
    },
    getDetail() {
      GetRoleList({
        user_id: this.$store.getters.userinfo.id,
        page_size: 500,
        page_no: 1
      }).then((response) => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.roleList = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList(data = {}) {
      const { tableListQuery = {} } = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      GetStockInDetailsList({
        ...listQuery,
        ...tableListQuery
      }).then((response) => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 用户岗位角色列表右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 岗位权限列表右键操作
    rightMenuOperationPermission(childProps) {
      const { row, column, event } = childProps
      this.$refs.menuPermission.openMenu(row, column, event)
      this.activeTableRow = row
    },
    //获取用户权限列表
    getUserPermissionApplyList(data = {}) {
      let { tableListQuery = {} } = data
      const params = {
        serviceType: 'UserPermissionApply',
        applyType: '1,2',
        ...tableListQuery
      }
      GetPermissionApplyBillList(params).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.roleApplyList = res.data.res_content.data_list
          this.role_field_conf = res.data.res_content.field_conf
          this.role_total = res.data.res_content.total_count
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    //获取角色权限列表
    getUserRolePermissionList(data = {}) {
      let { tableListQuery = {} } = data
      const params = {
        serviceType: 'RolePermissionApply',
        applyType: '3',
        ...tableListQuery
      }
      GetPermissionApplyBillList(params).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.psApplyList = res.data.res_content.data_list
          this.ps_field_conf = res.data.res_content.field_conf
          this.ps_total = res.data.res_content.total_count
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    getInfo() {
      this.listLoading = true
      GetAllFunctions(this.listQuery).then((response) => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.functionlist = response.data.res_content
          this.handleGetDetail()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleDetail(role_code, role_name) {
      this.listQuery.role_code = role_code
      this.listQuery.role_name = role_name
      this.dialogFormVisible = true
      this.getInfo()
    },
    handleGetDetail() {
      GetRoleInfoByCode({ role_code: this.listQuery.role_code }).then(
        (response) => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            this.userfunctionlist = response.data.res_content
            response.data.res_content.available_function_list.forEach(
              (element) => {
                element.id = element.function_id
                if (element.use_limit_flag) {
                  this.functionlist.forEach((item) => {
                    if (item.children.length) {
                      item.children.forEach((item1) => {
                        if (element.function_id == item1.id) {
                          item1.use_limit_flag = element.use_limit_flag
                        }
                        if (item1.children.length) {
                          item1.children.forEach((a) => {
                            if (element.function_id == a.id) {
                              a.use_limit_flag = element.use_limit_flag
                            }
                            if (a.children.length) {
                              a.children.forEach((b) => {
                                if (element.function_id == b.id) {
                                  b.use_limit_flag = element.use_limit_flag
                                }
                              })
                            }
                          })
                        }
                      })
                    }
                  })
                }
              }
            )
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    }
  }
}
//{"search":[{"type":"input","placeholder":"产品编号","model":"product_code ","isRequire":true},{"placeholder":"产品名称","type":"input","model":"product_name ","isRequire":true},{"placeholder":" 产品中文名","model":"product_chinese_name","type":"input","isRequire":true},{"placeholder":"批准文号","model":"approval_number","type":"input","isRequire":true},{"type":"select","placeholder":"品牌","model":"brand_code","data":"brandList","func":"GetBrandList","value":"brand_code","label":"brand_name","isRequire":true},{"type":"select","model":"responsible_man","placeholder":"责任人","func":"GetUserList","data":"userList","label":"user_name","value":"id","isRequire":true},{"placeholder":"预计拿证时间","model":"estimated_certificate_time","type":"datepicker","isRequire":false},{"placeholder":"包装是否已审核","type":"checkbox","model":"is_package_checked","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"配方是否已审核","model":"is_formula_checked","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"样品是否已送检 ","model":"is_sample_inspection","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"CFS是否已提供 ","model":"is_cfs_provided","true_label":"1","false_label":"0"},{"model":"is_gmp_provided","placeholder":"GMP是否已提供 ","type":"checkbox","true_label":"1","false_label":"0"},{"placeholder":"OEM协议是否已提供 ","model":"is_oem_protocal_provided","type":"checkbox","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"生产工艺是否已提供 ","model":"is_technology_provided","true_label":"1","false_label":"0"},{"placeholder":"产品规格书是否已提供 ","model":"is_specification_provided","type":"checkbox","true_label":"1","false_label":"0"},{"type":"input","placeholder":"备注","model":"remark"}],"table":[],"name":"cfdaDetail","file":"brand","saveport":"AddCfdaProgressTrack","getport":"","getparam":"","link":"cfdaList","title":"CFDA详情"}
</script>
<style lang="scss" scoped>
.demo-ruleForm {
  margin: 40px 0 0 0;
}
.upload_image {
  width: 50px;
  height: 50px;
}
.btn-area {
  margin-bottom: 20px;
  .right-btn {
    margin-left: 30px;
  }
}
/deep/.el-card__header {
  border-bottom: 0;
  padding-bottom: 8px;
}
/deep/.el-card__body {
  padding: 0 20px 20px 20px;
}
</style>

