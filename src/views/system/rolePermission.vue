<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box role-permission">
      <el-card class="first-card">
        <el-row type="flex" align="middle" justify="space-between">
          <div class="flex_start_center">
          <div v-show="isLoadFinish"  class="mr_20">
            <tag :scene="changeType()[1]">{{changeType()[0]}}</tag>
            <el-button type="primary" class="primary-btn" :loading="saveLoading" v-if="!detailPage.includes(type)" @click="saveData()">保存</el-button>
            <el-button type="primary" class="primary-btn" :loading="saveApprovalLoading" v-if="!detailPage.includes(type)" @click="saveData('approval')">保存并提交审批</el-button>
            <el-button type="primary" class="primary-btn" :loading="editLoading" @click="edit" v-if="detailPage.includes(type)&&changeType()[0]==='草稿'">去编辑</el-button>
            <el-button type="primary" class="primary-btn" :loading="approvalLoading" v-if="detailPage.includes(type)&&changeType()[0]==='草稿'" @click="createApprovalFlow">提交审批</el-button>
            <el-button type="primary" class="primary-btn" @click="copyDoc" v-if="detailPage.includes(type)&&changeType()[0]==='已驳回'">复制</el-button>
            <el-button @click="back" size="mini" class="hasIcon-btn color333" type="default">返回</el-button>
          </div>
          <el-alert v-show="type==='addRolePermission'" title="该申请通过后会对拥有该角色的所有用户全部生效。提交审批后,可在飞书-审批-已发起查看审批进度。" class="alert-title" type="warning" show-icon :closable="false">
          </el-alert>
        </div>
        </el-row>

      </el-card>
      <div class="body">
        <el-card>
          <el-form :model="userForm" ref="userForm" class="role-form" :disabled="type==='rolePermissionDetail'||type==='editRolePermission'">
            <el-form-item label='角色名称' prop='role_code' class="common-item" :rules="[
      { required: true, message: '请输入角色名称', trigger: 'blur' }]">
              <el-select v-model="userForm.role_code" placeholder="请选择" @change="changeRole" clearable>
                <el-option v-for="item in userRoleList" :key="item.role_code" :label="item.role_name" :value="item.role_code">
                </el-option>
              </el-select>
            </el-form-item>
          </el-form>
        </el-card>
        <el-card class="common-card">
          <el-row>
            <el-col :span="11" class="title-area">
              <div class="require-flag">角色权限</div>

              <div v-if="!detailPage.includes(type)">
                <el-button @click="delItem('role')" type="primary">删除</el-button>
                <el-button @click="addUserRole" type="primary">新增</el-button>
              </div>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="11">
              <ux-grid ref="roleTable" v-loading="tableLoading" class="tableStyle2" :data="comUserRoleList" height="250" :show-overflow="false" fit stripe cell-class-name="cell" @selection-change="handleSelectionChange" border>
                <ux-table-column type="checkbox" width="30" v-if="!detailPage.includes(type)" :show-overflow="false" />
                <ux-table-column field="item_name" title="权限" width="180" />
                <ux-table-column title="页面控件" width="180">
                  <template slot-scope="scope">
                    {{scope.row.subdetailList?changeElements(scope.row.subdetailList):''}}
                  </template>
                </ux-table-column>
                <ux-table-column title="变动项" width="180">
                  <template slot-scope="scope">
                    {{changeTypeMap[scope.row.change_item_type]}}
                  </template>
                </ux-table-column>
                <ux-table-column title="更新时间">
                  <template slot-scope="scope">
                    <span>{{ scope.row.update_time?parseTime(scope.row.update_time,'{y}-{m}-{d} {h}:{i}:{s}'):"" }}</span>
                  </template>
                </ux-table-column>
              </ux-grid>
            </el-col>
          </el-row>
        </el-card>
        <el-card class="common-card">
          <el-row>
            <el-col :span="11" class="title-area">
              <div>角色可用仓库</div>

              <div v-if="!detailPage.includes(type)">
                <el-button @click="delItem('warehouse')" type="primary">删除</el-button>
                <el-button @click="openStoreDialog" type="primary">新增</el-button>
              </div>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="11">
              <ux-grid ref="wareHouseTable" v-loading="tableLoading" class="tableStyle2" stripe :show-overflow="false" :data="userWarehouseList" height="250" use-virtual :big-data-checkbox="true" @selection-change="handleSelectionChangeWarehouse" border>
                <ux-table-column type="checkbox" width="30" v-if="!detailPage.includes(type)" />
                <ux-table-column field="item_name" title="仓库">
                </ux-table-column>
                <ux-table-column title="变动项">
                  <template slot-scope="scope">
                    {{changeTypeMap[scope.row.change_item_type]}}
                  </template>
                </ux-table-column>
                <ux-table-column title="更新时间">
                  <template slot-scope="scope">
                    <span>{{ scope.row.update_time?parseTime(scope.row.update_time,'{y}-{m}-{d} {h}:{i}:{s}'):"" }}</span>
                  </template>
                </ux-table-column>
              </ux-grid>
            </el-col>
          </el-row>
        </el-card>
        <el-card class="common-card">
          <el-row>
            <el-col :span="11" class="title-area">
              <div>角色可用价格</div>
              <div v-if="!detailPage.includes(type)">
                <el-button @click="delItem('price')" type="primary">删除</el-button>
                <el-button @click="openPriceDialog" type="primary">新增</el-button>
              </div>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="11">
              <ux-grid ref="priceTable" v-loading="tableLoading" class="tableStyle2" :show-overflow="false" :data="userPriceList" height="250" use-virtual :big-data-checkbox="true" @selection-change="handleSelectionChangePrice" border>
                <ux-table-column type="checkbox" width="30" v-if="!detailPage.includes(type)" />
                <ux-table-column field="item_name" title="价格">
                </ux-table-column>
                <ux-table-column title="变动项">
                  <template slot-scope="scope">
                    {{changeTypeMap[scope.row.change_item_type]}}
                  </template>
                </ux-table-column>
                <ux-table-column title="更新时间">
                  <template slot-scope="scope">
                    <span>{{ scope.row.update_time?parseTime(scope.row.update_time,'{y}-{m}-{d} {h}:{i}:{s}'):"" }}</span>
                  </template>
                </ux-table-column>
              </ux-grid>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
    <Recombination ref="roleRecombination" title="新增权限" :icon-flag="false" top="10vh" width="600" class="common-form permission-dialog" height="50vh">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          {{type}}
          <el-form :model="roleForm" ref="roleForm" :rules="roleFormRules" :disabled="type==='rolePermissionDetail'">
            <el-form-item label="权限" prop="name">
              <el-select v-trim v-model="roleForm.name" placeholder="请选择权限" filterable remote clearable :remote-method="remotePage" style="width: 200px;" class="filter-item">
                <el-option v-for="item in pageList" :key="item.function_id" :label="`${transformSupplierFlag(item.supplier_flag) +item.function_name }`" :value="item.function_id" />
              </el-select>
              <div class="option-list">
                <template v-if="pageChoose.length>0">
                  <el-row class="single-option" v-for="(item,index) in pageChoose[0].elements" :key="index">
                    <el-col :span="8">
                      <el-checkbox v-model="item.checked" @change="changeCheckBox">{{item.function_name}}</el-checkbox>
                    </el-col>
                    <el-col :span="12" :offset="4">
                      <el-select v-model="item.use_limit_flag" placeholder="" @change="changeLimitFlag(item)">
                        <el-option v-for="item in use_limit_flag" :label="item.label" :value="item.value" :key="item.value"></el-option>
                      </el-select>
                    </el-col>
                  </el-row>
                </template>

              </div>
            </el-form-item>
            <el-form-item class="btn-area">

              <el-button @click="cancelRcbRole('roleForm')">取消</el-button>
              <el-button type="primary" @click="addRole('roleForm')">确定</el-button>
            </el-form-item>
          </el-form>
        </transition>
      </div>
    </Recombination>
    <Recombination ref="wareHouseRecombination" title="新增仓库" :icon-flag="false" top="10vh" width="350" class="common-form">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <el-form :model="wareHouseForm" ref="wareHouseForm" :rules="roleFormRules">
            <el-form-item label="仓库" prop="house_no">

              <el-select v-trim v-model="wareHouseForm.house_no" placeholder="请选择仓库" remote :remote-method="remoteWarehouse" filterable style="width: 200px;" class="filter-item">
                <el-option v-for="item in wareHouseList" :key="item.strKey" :label="item.strKey" :value="item.strValue" />
              </el-select>

            </el-form-item>
            <el-form-item class="btn-area">
              <el-button @click="cancelRcbStore('wareHouseForm')">取消</el-button>
              <el-button type="primary" @click="addWareHouse('wareHouseForm')">确定</el-button>
            </el-form-item>
          </el-form>
        </transition>
      </div>
    </Recombination>
    <Recombination ref="priceRecombination" title="新增价格" :icon-flag="false" top="10vh" width="350" class="common-form">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <el-form :model="priceForm" ref="priceForm" :rules="priceFormRules " label-position="left">
            <el-form-item label="价格" prop="price_name">

              <el-select v-trim v-model="priceForm.price_name" placeholder="请选择价格" remote :remote-method="remotePrice" filterable style="width: 200px;" class="filter-item">
                <el-option v-for="item in priceList" :key="item.value" :label="item.name" :value="item.value" />
              </el-select>

            </el-form-item>
            <el-form-item v-if="type!=='newUserPermissionDetail'&&type!=='userChangePermissionDetail'" class="btn-area">
              <el-button @click="cancelAddPrice('priceForm')">取消</el-button>
              <el-button type="primary" @click="addPrice('priceForm')">确定</el-button>
            </el-form-item>
          </el-form>
        </transition>
      </div>
    </Recombination>
  </div>
</template>
<script>
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import Recombination from '@/components/Recombination'
import {
  GetRolePermissionsByUserId,
  SavePermissionApplyBill,
  GetRolesByUserId,
  EexcuteDataSource,
  GetProductPriceList,
  GetSingleFunctionsAndElement,
  GetPermissionApplyBill,
  CreateApprovalFlow
} from '@/api/system'
import { v4 as uuid } from 'uuid'
import { GetBrandList } from '@/api/common'
import { parseTime } from '@/utils/index'
import { GetBaseDataByCodetype, GetUserList } from '@/api/common'
import { GetStockInDetailsList } from '@/api/bhStockControl/ASNWarehousingDetailList'
export default {
  name: 'oakUser',
  components: { Contextmenu, CommonTable, Recombination },
  data() {
    return {
      parseTime,
      use_limit_flag: [
        { value: '-1', label: '不可见' },
        { value: '0', label: '只读' },
        { value: '9', label: '无限制' }
      ],
      userLimitFlagMap: {
        '-1': '不可见',
        0: '只读',
        9: '无限制'
      },
      id: '',
      type: '',
      backPath: '',
      userForm: {
        role_code: ''
      },
      detailInfo: {},
      changeTypeMap: {},
      roleForm: { name: '' },
      wareHouseForm: { house_no: '' },
      priceForm: { price_name: '' },
      primaryUserList: [],
      changeItemList: [],
      saveApprovalLoading: false,
      loading: false,
      saveLoading: false,
      approvalLoading: false,
      roleListLoading: false,
      storeListLoading: false,
      brandListLoading: false,
      tableLoading: false,
      editLoading: false,
      isLoadFinish: false,
      detailPage: ['rolePermissionDetail'],
      description: '请员工使用自己的真实姓名',
      userRoleList: [],
      detailList: [],
      detailList: [],
      wareHouseList: [],
      priceList: [],
      list: [],
      pageList: [],
      total: 0,
      fieldConf: {},
      listQuery: {
        supplier_flag: '',
        role_code: ''
      }, //搜索条件
      multipleSelection: [],
      multipleSelectionPrice: [],
      multipleSelectionWarehouse: [],
      roleFormRules: {
        name: {
          required: true,
          message: '请选择角色',
          trigger: 'change'
        }
      },
      roleFormRules: {
        name: {
          required: true,
          message: '请选择权限',
          trigger: 'change'
        }
      },

      wareHouseFormRules: {
        house_no: {
          required: true,
          message: '请选择仓库',
          trigger: 'change'
        }
      },
      priceFormRules: {}
    }
  },
  computed: {
    //用户角色列表
    comUserRoleList() {
      return this.detailList.filter((item) => item.item_type === 4)
    },
    //用户仓库列表
    userWarehouseList() {
      return this.detailList.filter((item) => item.item_type === 5)
    },
    //用户价格列表
    userPriceList() {
      return this.detailList.filter((item) => item.item_type === 6)
    },
    pageChoose() {
      return this.pageList.filter(
        (item) => item.function_id === this.roleForm.name
      )
    }
  },
  mounted() {
    const { id, type, backPath, apply_category, isCopy } = this.$route.query
    this.apply_category = apply_category
    this.id = id
    this.isCopy = isCopy
    this.type = type
    this.backPath = backPath

    this.getTypeObj()
    if (!id) {
      //新建请求数据
      this.getUserRoleList()
      this.getRoleInfo()
      this.isLoadFinish = true
    } else {
      this.getPermissionApplyBill(this.id)
    }
    this.getList()
    this.getUserRoleList()
  },
  beforeDestroy() {
    this.detailList = []
  },

  methods: {
    changeCheckBox() {
      this.$forceUpdate()
    },
    changeLimitFlag(item) {
      const findItem = this.pageChoose[0].elements.find(
        (eleItem) => eleItem.id == item.id
      )
      this.$forceUpdate()
    },
    formatDetailList() {
      this.detailList.forEach((item) => {
        if (item.id) {
          item.uuid = item.id
        } else {
          item.uuid = uuid()
        }
      })
      this.initDetailList.forEach((item) => {
        if (item.id) {
          item.uuid = item.id
        } else {
          item.uuid = uuid()
        }
      })
    },
    changeType() {
      const returnVal = []
      const status_name = this.userForm.status_name || '草稿'
      const status_style = this.userForm.status_style || 'start'
      returnVal.push(status_name)
      returnVal.push(status_style)
      return returnVal
    },
    changeElements(list) {
      let arr = list.map((item) => {
        this.use_limit_flag[item.user_limit_flag.toString()]
        return `${item.item_name}( ${
          this.userLimitFlagMap[item.user_limit_flag.toString()]
        } )`
      })
      return arr.join(',')
    },
    transformSupplierFlag(supplier_flag) {
      if (supplier_flag == 0) {
        return '(ERP辅助系统(旧)) '
      }
      if (supplier_flag == 1) {
        return '(poplar) '
      }
      if (supplier_flag == 2) {
        return '(oak) '
      }
      if (supplier_flag == 3) {
        return '(coco) '
      }
      if (supplier_flag == 4) {
        return '(maple) '
      }
    },
    getPermissionApplyBill(id) {
      this.tableLoading = true
      GetPermissionApplyBill({ serviceType: 'RolePermissionApply', id }).then(
        (res) => {
          this.tableLoading = false
          if (res.data.res_status_code == 0) {
            const { status, detailList, role_code, status_name, status_style } =
              res.data.res_content
            this.detailList = detailList
            this.initDetailList = detailList.concat()
            this.formatDetailList()
            this.userForm = {
              ...this.userForm,
              status,
              status_name,
              status_style,
              role_code
            }
            this.detailInfo = res.data.res_content
            this.$forceUpdate()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
          this.isLoadFinish = true
        }
      )
    },
    //删除项
    delItem(type) {
      let selection = []
      switch (type) {
        case 'role':
          selection = this.multipleSelection
          break
        case 'warehouse':
          selection = this.multipleSelectionWarehouse
          break
        default:
          selection = this.multipleSelectionPrice
      }
      selection.forEach((item) => {
        const findIndex = this.initDetailList.findIndex(
          (initItem) => initItem.uuid === item.uuid
        )
        const findNowIndex = this.detailList.findIndex(
          (nowItem) => nowItem.uuid === item.uuid
        )
        if (findIndex > -1 && findNowIndex > -1) {
          this.detailList[findNowIndex].change_item_type = '2'
          if (type === 'role' && this.detailList[findNowIndex].subdetailList) {
            //角色特殊处理
            this.detailList[findNowIndex].subdetailList.forEach(
              (item) => (item.change_item_type = '2')
            )
          }
          //子项变动类型为删除，循环
          this.changeItemList.push(this.detailList[findNowIndex])
        } else {
          this.detailList.splice(findNowIndex, 1)
        }
      })
      this.multipleSelection = []
      switch (type) {
        case 'role':
          this.$refs.roleTable.clearSelection()
          break
        case 'warehouse':
          this.$refs.wareHouseTable.clearSelection()
          break
        default:
          this.$refs.priceTable.clearSelection()
      }
    },
    //复制单据
    copyDoc() {
      this.userForm.status_name = ''
      this.userForm.status_style = ''
      this.type = 'addRolePermission'
      this.apply_category = 3
      this.isCopy = true
    },
    remotePage(query) {
      if (query) {
        GetSingleFunctionsAndElement({
          function_name: query || ''
        }).then((response) => {
          if (+response.data.res_status_code === 0) {
            this.pageList = response.data.res_content.map((item) => {
              return { strKey: item.name, strValue: item.value, ...item }
            })

            const initPageList = this.detailList.filter(
              (item) => item.subdetailList && item.change_item_type !== '2'
            )
            //有数据，elements默认user_limit_flag
            if (this.pageList.length > 0) {
              this.pageList.forEach((item) => {
                if (item.elements && item.elements.length > 0) {
                  item.elements.forEach((item) => (item.use_limit_flag = '9'))
                }
                const findItem = initPageList.find(
                  (page) =>
                    parseInt(page.item_id) === parseInt(item.function_id)
                )
                if (findItem) {
                  item.elements.forEach((item) => {
                    let findElement = findItem.subdetailList.find(
                      (ele) => parseInt(ele.item_id) === parseInt(item.id)
                    )
                    if (findElement) {
                      item.use_limit_flag = String(findElement.user_limit_flag)
                      item.checked = true
                    }
                  })
                }
              })
            }
          } else {
            this.$message.error(response.data.res_message)
          }
        })
      }
    },
    remotePrice(query) {
      if (query) {
        GetProductPriceList({
          price_name: query || ''
        }).then((response) => {
          if (+response.data.res_status_code === 0) {
            this.priceList = response.data.res_content
          } else {
            this.$message.error(response.data.res_message)
          }
        })
      }
    },

    //获取变动项 code_type
    async getTypeObj() {
      await GetBaseDataByCodetype({ codetype: 'OperateChangeItemType' }).then(
        (response) => {
          if (response.data.res_status_code === '0') {
            const list = response.data.res_content
            list.forEach((item) => {
              this.changeTypeMap[item.value] = item.name
            })
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    //用户角色下拉框内容
    getUserRoleList() {
      const params = { user_id: this.$store.getters.userinfo.id }
      this.tableLoading = true
      GetRolesByUserId(params).then((response) => {
        this.tableLoading = false
        if (response.data.res_status_code === '0') {
          this.userRoleList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    changeRole() {
      this.getRoleInfo(this.userForm.role_code)
    },
    //获取角色详情
    getRoleInfo(role_code) {
      const params = { role_code }
      GetRolePermissionsByUserId(params).then((response) => {
        if (response.data.res_status_code == 0) {
          const detailList = response.data.res_content.detailList
          this.initDetailList = detailList.concat()
          this.detailList = detailList.concat()
          this.formatDetailList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    remoteWarehouse(query) {
      if (query) {
        EexcuteDataSource({
          data_source_code: 'GetWarehouseList',
          keyword_value: query || ''
        }).then((response) => {
          if (+response.data.res_status_code === 0) {
            this.wareHouseList = response.data.res_content
          } else {
            this.$message.error(response.data.res_message)
          }
        })
      }
    },

    back() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: '/system/myRoleList',
        query: { refreshType: 'rolePermissionList' }
      })
    },
    //取消添加角色
    cancelRcbRole(formName) {
      this.$refs[formName].resetFields()
      this.$refs.roleRecombination.handleClose()
    },
    addRole(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const findItem = this.detailList.find(
            (findItem) =>
              findItem.item_id === String(this.pageChoose[0].function_id)
          )
          const filterItems = this.detailList.filter(
            (findItem) =>
              findItem.item_id === String(this.pageChoose[0].function_id)
          )
          let flag = false
          filterItems.forEach((item) => {
            if (item.change_item_type !== '2' && !item.subdetailList) {
              flag = true
            }
          })
          if (flag) {
            this.$message.error('页面已存在')
            return false
          }
          let subdetaillist = this.pageChoose[0].elements

          if (subdetaillist) {
            subdetaillist = subdetaillist.filter((item) => item.checked)
            subdetaillist = subdetaillist.map((item) => {
              return {
                detail_item_id: this.pageChoose[0].function_id.toString(),
                item_id: item.id.toString(),
                item_name: item.function_name,
                user_limit_flag: parseInt(item.use_limit_flag),
                change_item_type: '1'
              }
            })
          }
          const findPage = this.detailList.find(
            (item) =>
              item.item_id === this.pageChoose[0].function_id.toString() &&
              item.change_item_type !== '2'
          )
          const findInitPage = this.changeItemList.find(
            (item) =>
              item.item_id === this.pageChoose[0].function_id.toString() &&
              item.change_item_type !== '2'
          )
          if (findPage) {
            findPage.change_item_type = '1'
            findPage.subdetailList = subdetaillist
            if (findInitPage) {
              findInitPage.subdetailList = subdetaillist
            } else {
              this.changeItemList.push(findPage)
            }
            // findInitPage.subdetailList = subdetaillist
          } else {
            this.detailList.push({
              uuid: uuid(),
              id: 0,
              item_type: 4,
              change_item: 1,
              change_item_type: '1',
              item_id: this.pageChoose[0].function_id.toString(),
              item_name: this.pageChoose[0].function_name,
              subdetailList: subdetaillist,
              update_time: ''
            })
            this.changeItemList.push({
              uuid: uuid(),
              id: 0,
              item_type: 4,
              change_item: 1,
              change_item_type: '1',
              item_id: this.pageChoose[0].function_id.toString(),
              item_name: this.pageChoose[0].function_name,
              subdetailList: subdetaillist,
              update_time: ''
            })
          }

          this.cancelRcbRole('roleForm')
        } else {
          // this.cancelRcbRole()
          return false
        }
      })
    },
    openStoreDialog() {
      this.$refs.wareHouseRecombination.handleOpenDialog()
    },
    addWareHouse(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const wareHouse = this.wareHouseList.find(
            (item) => item.strValue === this.wareHouseForm.house_no
          )

          const findItem = this.detailList.find(
            (findItem) => findItem.item_id === wareHouse.strValue
          )
          let flag = false
          const filterItems = this.detailList.filter(
            (findItem) => findItem.item_id === this.wareHouseForm.house_no
          )
          filterItems.forEach((item) => {
            if (item.change_item_type !== '2') {
              flag = true
            }
          })
          if (flag) {
            this.$message.error('仓库已存在，请重新选择')
            return
          }

          this.detailList.push({
            uuid: uuid(),
            id: 0,
            item_type: 5,
            change_item: 1,
            change_item_type: '1',
            item_id: wareHouse.strValue,
            item_name: wareHouse.strKey,
            update_time: ''
          })
          this.changeItemList.push({
            uuid: uuid(),
            id: 0,
            item_type: 5,
            change_item: 1,
            change_item_type: '1',
            item_id: wareHouse.strValue,
            item_name: wareHouse.strKey,
            update_time: ''
          })
          this.cancelRcbStore('wareHouseForm')
        } else {
          // this.cancelRcbStore()
          return false
        }
      })
    },
    //添加价格
    openPriceDialog() {
      this.$refs.priceRecombination.handleOpenDialog()
    },
    addPrice(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const price = this.priceList.find(
            (item) => item.value === this.priceForm.price_name
          )
          // const findItem = this.detailList.find(
          //   (findItem) => findItem.item_id === price.value
          // )
          let flag = false
          const filterItems = this.detailList.filter(
            (findItem) => findItem.item_id === price.value
          )
          filterItems.forEach((item) => {
            if (item.change_item_type !== '2') {
              flag = true
            }
          })
          if (flag) {
            this.$message.error('价格已存在，请重新选择')
            return
          }

          this.detailList.push({
            uuid: uuid(),
            id: 0,
            item_type: 6,
            change_item: 1,
            change_item_type: '1',
            item_id: price.value,
            item_name: price.name,
            update_time: ''
          })
          this.changeItemList.push({
            uuid: uuid(),
            id: 0,
            item_type: 6,
            change_item: 1,
            change_item_type: '1',
            item_id: price.value,
            item_name: price.name,
            update_time: ''
          })
          this.cancelAddPrice('priceForm')
        } else {
          // this.cancelAddPrice()
          return false
        }
      })
    },
    //取消添加店铺
    cancelRcbStore(formName) {
      this.$refs[formName].resetFields()
      this.$refs.wareHouseRecombination.handleClose()
    },
    //取消添加品牌
    cancelAddPrice(formName) {
      this.$refs[formName].resetFields()
      this.$refs.priceRecombination.handleClose()
    },
    //用户角色必须要有一项更改
    checkValidate() {
      if (this.comUserRoleList.length === 0) {
        this.$message.error('请选择用户角色变动项')
      }
      return
    },

    getParams(approvalType) {
      //新增
      if (!this.id) {
        this.changeItemList = this.detailList
      }
      //复制
      if (this.id && this.isCopy) {
        this.changeItemList = this.detailList
        this.changeItemList.forEach((item) => {
          item.id = 0
          item.master_id = 0
          if (item.subdetailList) {
            item.subdetailList.forEach((item) => {
              item.id = 0
              item.master_id = 0
            })
          }
        })
      }
      this.changeItemList.forEach((item) => {
        delete item.uuid
      })
      let params = {
        serviceType: 'RolePermissionApply',
        id: this.isCopy ? 0 : parseInt(this.id) || 0,
        apply_category: parseInt(this.apply_category),
        role_code: this.userForm.role_code,
        isSubmitApproval: approvalType ? true : false,
        apply_user_id: this.$store.getters.userinfo.id,
        detailList: this.changeItemList
      }
      params = { ...this.detailInfo, ...params }
      return params
    },

    saveData(approvalType) {
      this.$refs['userForm'].validate((valid) => {
        if (valid) {
          this.checkValidate()
          if (approvalType) {
            this.saveApprovalLoading = true
          } else {
            this.saveLoading = true
          }
          const params = this.getParams(approvalType)
          // return
          SavePermissionApplyBill(params).then((response) => {
            if (approvalType) {
              this.saveApprovalLoading = false
            } else {
              this.saveLoading = false
            }
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: response.data.res_message
              })
              this.$store.dispatch('delView', this.$route)
              this.$router.push({
                path: '/system/myRoleList',
                query: {
                  t: +new Date(), //保证每次点击路由的query项都是不一样的，确保会重新刷新view
                  refreshType: 'rolePermissionList'
                }
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
          //保存时需要传入变动项
          // alert('submit!')
        } else {
          this.$message({
            type: 'error',
            message: '表单校验不通过'
          })
        }
      })
    },
    createApprovalFlow() {
      this.approvalLoading = true
      CreateApprovalFlow({
        serviceType: 'RolePermissionApply',
        id: parseInt(this.id)
      }).then((response) => {
        this.approvalLoading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: response.data.res_message
          })
          this.$store.dispatch('delView', this.$route)
          this.$router.push({
            path: '/system/myRoleList',
            query: { refreshType: 'rolePermissionList' }
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    //去编辑
    edit() {
      this.type = 'editRolePermission'
      this.apply_category = 3
      this.$forceUpdate()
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
    //删除用户角色权限
    delRolePermission() {
      const selectionArr = this.multipleSelection.map((item) => item.id)
      this.list = this.list.filter((v) => !selectionArr.includes(v.id))
    },
    //添加用户角色权限
    addUserRole() {
      if (!this.userForm.role_code) {
        this.$message.error('请先选择角色')
        return
      }
      this.$refs.roleRecombination.handleOpenDialog()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleSelectionChangeWarehouse(val) {
      this.multipleSelectionWarehouse = val
    },
    handleSelectionChangePrice(val) {
      this.multipleSelectionPrice = val
    }
  }
}
</script>
<style lang="scss" scoped>
.btn-area {
  text-align: right;
}
.common-detail {
  font-size: 14px;
  .role-form {
    padding-top: 15px;
    padding-left: 15px;
  }
  .alert-title {
    width: auto;
  }

  /deep/ .el-form {
    .common-item {
      .el-form-item__content {
        padding-left: 24px;
      }
    }
  }
  .first-card {
    padding: 10px;
    height: 50px;
  }
  //远程搜索无下拉标志
  .common-form {
    /deep/ .el-select {
      .el-select__caret:first-child::before {
        content: '\e6e1';
      }
      .is-focus {
        .el-select__caret:first-child {
          transform: rotateZ(0deg);
        }
      }
    }
    .btn-area {
      text-align: right;
    }
  }
  .require-flag::before {
    content: '*';
    color: #f56c6c;
    margin-right: 4px;
  }
  .description-area {
    display: flex;
  }
  .el-icon-question {
    font-size: 20px;
    padding-right: 10px;
  }

  .common-card {
    padding: 15px;
    .title-area {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 15px;
    }
  }
  .permission-dialog {
    min-height: 400px;
  }
}
.option-list {
  margin-top: 20px;
  margin-bottom: 10px;
  .single-option {
    display: flex;
    align-items: center;
    margin: 15px 0;

    /deep/.el-checkbox__label {
      white-space: normal;
    }
  }
}
/deep/.elx-body--column {
  background-color: white !important;
}
/deep/ .elx-table .elx-cell--checkbox .elx-checkbox--icon,
.elx-table--filter-option .elx-checkbox--icon {
  font-size: 16px !important;
}
/deep/ .elx-table .elx-body--column.col--ellipsis > .elx-cell {
  max-height: none;
}
</style>
