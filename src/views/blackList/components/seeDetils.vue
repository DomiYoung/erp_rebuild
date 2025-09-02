<template>
  <div id="seeDetils" class="launchArea">
    <el-dialog :title="title" :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false">
      <el-form ref="form">
        <el-form-item label="店铺名称" label-width="110px" v-if="show_shopData">
          <div>(已选择{{ shopData.length }}个)</div>
          <el-table :data="shopData" key="shopData" ref="shopData" :row-style="rowStyle" border :show-header="false" class="shop_table" highlight-current-row max-height="180">
            <el-table-column prop="seller_shop">
              <template slot-scope="scope">{{ scope.row.seller_shop }}</template>
            </el-table-column>
          </el-table>
        </el-form-item>

        <el-form-item label="客户主体" label-width="110px" v-if="show_customMainData">
          <div>(已选择{{ customMainData.length }}个)</div>
          <el-table
            :data="customMainData"
            key="customMainData"
            ref="customMainData"
            :row-style="rowStyle"
            border
            :show-header="false"
            class="shop_table"
            highlight-current-row
            max-height="180"
          >
            <el-table-column prop="seller_shop">
              <template slot-scope="scope">{{ scope.row.name }}({{ scope.row.seller_shop }})</template>
            </el-table-column>
          </el-table>
        </el-form-item>

        <el-form-item label="客户网名" label-width="110px" v-if="show_netNameData">
          <div>(已选择{{ netNameData.length }}个)</div>
          <el-table
            :data="netNameData"
            key="netNameData"
            ref="netNameData"
            :row-style="rowStyle"
            border
            :show-header="false"
            class="shop_table"
            highlight-current-row
            max-height="180"
          >
            <el-table-column prop="seller_shop">
              <template slot-scope="scope">{{ scope.row.seller_nickname }}({{ scope.row.seller_shop }})</template>
            </el-table-column>
          </el-table>
        </el-form-item>

        <el-form-item label="收货电话" label-width="110px" v-if="show_phoneData">
          <div>(已选择{{ phoneData.length }}个)</div>
          <el-table :data="phoneData" key="phoneData" ref="phoneData" :row-style="rowStyle" border :show-header="false" class="shop_table" highlight-current-row max-height="180">
            <el-table-column prop="seller_shop">
              <template slot-scope="scope">{{ scope.row.receiver_phone }}({{ scope.row.seller_shop }})</template>
            </el-table-column>
          </el-table>
        </el-form-item>

        <el-form-item label="收货地址" label-width="110px" v-if="show_receiveAddressData">
          <div>(已选择{{ receiveAddressData.length }}个)</div>
          <el-table
            :data="receiveAddressData"
            key="receiveAddressData"
            ref="receiveAddressData"
            :row-style="rowStyle"
            border
            :show-header="false"
            class="shop_table"
            highlight-current-row
            max-height="180"
          >
            <el-table-column prop="seller_shop">
              <template slot-scope="scope">{{ scope.row.receiver_address }}({{ scope.row.seller_shop }})</template>
            </el-table-column>
          </el-table>
        </el-form-item>

        <el-form-item label="旺旺ID" label-width="110px" v-if="show_wangIdData">
          <div>(已选择{{ wangIdData.length }}个)</div>
          <el-table
            :data="wangIdData"
            key="wangIdData"
            ref="wangIdData"
            :row-style="rowStyle"
            border
            :show-header="false"
            class="shop_table"
            highlight-current-row
            max-height="180"
          >
            <el-table-column prop="seller_shop">
              <template slot-scope="scope">{{ scope.row.wwid }}({{ scope.row.seller_shop }})</template>
            </el-table-column>
          </el-table>
        </el-form-item>

        <el-form-item label="店铺链接" label-width="110px" v-if="show_shopLinkData">
          <div>(已选择{{ shopLinkData.length }}个)</div>
          <el-table
            :data="shopLinkData"
            key="shopLinkData"
            ref="shopLinkData"
            :row-style="rowStyle"
            border
            :show-header="false"
            class="shop_table"
            highlight-current-row
            max-height="180"
          >
            <el-table-column prop="seller_shop">
              <template slot-scope="scope">{{ scope.row.seller_shop_shop_link }}({{ scope.row.seller_shop }})</template>
            </el-table-column>
          </el-table>
        </el-form-item>

        <el-form-item label="设置品牌/商品" label-width="110px" v-if="this.showBrand === 0">
          <div>指定品牌(已选择{{ brandTags.length }}个)</div>
          <div class="tag">
            <el-tag v-for="item in brandTags" :key="item.brand_code" style="margin: 5px">
              {{ item.brand_name }}
            </el-tag>
          </div>
        </el-form-item>
        <el-form-item label="设置品牌/商品" label-width="110px" v-if="this.showBrand === 1">
          <div>指定商品(已选择{{ goodsTags.length }}个)</div>
          <div class="tag">
            <el-tag v-for="item in goodsTags" :key="item.brand_name" style="margin: 5px">
              <el-popover placement="top-start" title="详情" trigger="hover" width="300">
                <div class="aaa">
                  <el-tag class="content_btn" style="margin: 2px" v-for="(itemChild, indexChild) in item.goods_list" :key="indexChild">
                    {{ itemChild.goods_no }}
                  </el-tag>
                </div>
                <span slot="reference">
                  {{ item.brand_name }}
                  <span style="color: red">{{ item.goods_list.length }}</span>
                </span>
              </el-popover>
            </el-tag>
          </div>
        </el-form-item>
        <el-form-item label="设置品牌/商品" label-width="110px" v-if="this.showBrand === 2">
          <div>全品牌</div>
        </el-form-item>
        <el-form-item label="录入黑名单原因" label-width="110px" prop="blacklist_reason">
          <el-input placeholder="输入录入黑名单的原因" v-trim v-model="blacklist_reason" class="filter-item" type="textarea" :rows="4" style="width: 691px" disabled />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer" style="text-align: center">
        <div v-if="this.row.bl_audit_status === 0">
          <el-button @click="visible = false">关 闭</el-button>
          <el-button @click="submit()" type="primary" :disabled="loading">确 认</el-button>
          <el-button type="danger" @click="edit('add')" :disabled="loading">编 辑</el-button>
        </div>
        <div v-if="this.row.bl_audit_status === 2">
          <el-button @click="visible = false">关 闭</el-button>
          <el-button type="primary" @click="allowProve()" v-if="this.is_audit === 1">通过审核</el-button>
          <el-button type="danger" @click="rejectProve()" v-if="this.is_audit === 1">驳 回</el-button>
        </div>
        <div v-if="this.row.bl_audit_status === 1">
          <el-button @click="visible = false">关 闭</el-button>
          <el-button type="danger" @click="stop()">停 用</el-button>
        </div>
        <div v-if="this.row.bl_audit_status === -1">
          <el-button @click="visible = false">关 闭</el-button>
        </div>
      </div>
    </el-dialog>
    <!-- 添加信息动态组件 -->
    <component :is="url" :lists="lists" />
  </div>
</template>

<script>
import {
  GetALLSet, // 查看全部设置
  CreateBlackListJJFlow, // 从草稿状态到待审核
  ApprovalBlackList, // 待审核状态的通过审批
  RejectBlackList, // 待审核状态驳回审批
  ReCall // 已审核状态停用操作
} from '@/api/blackList/BlacklistManagement'
export default {
  props: {
    // 父辈向子辈传参
    row: {
      type: Object,
      default: Object
    }
  },
  name: 'seeDetils',
  components: {
    // 组件的引用
  },
  data() {
    return {
      visible: false,
      rowStyle: { height: '30px' },
      title: '',
      // 选择店铺的表格
      shopData: [],
      show_shopData: false,
      // 客户网名
      netNameData: [],
      show_netNameData: false,
      // 客户主体
      customMainData: [],
      show_customMainData: false,
      // 收货地址
      receiveAddressData: [],
      show_receiveAddressData: false,
      // 收货电话
      phoneData: [],
      show_phoneData: false,
      // phoneSelection: [],
      // 旺旺ID
      wangIdData: [],
      show_wangIdData: false,
      // 店铺链接
      shopLinkData: [],
      show_shopLinkData: false,
      brandTags: [],
      goodsVal: [],
      blacklist_reason: '',
      lists: [],
      url: '',
      goodsTags: [],
      showBrand: -1,
      is_audit: 0,
      loading: false
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
  },
  mounted() {
    // 页面进入时加载内容时干些事情
    this.visible = true
    if (this.row.bl_audit_status === 0) {
      this.title = '查看黑名单设置--草稿'
    } else if (this.row.bl_audit_status === 1) {
      this.title = '查看黑名单设置--已审核'
    } else if (this.row.bl_audit_status === 2) {
      this.title = '查看黑名单设置--待审核'
    } else if (this.row.bl_audit_status === -1) {
      this.title = '查看黑名单设置--停用'
    }
    this.getList()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法
    getList() {
      let params = {
        id: this.row.id
      }
      GetALLSet(params).then(res => {
        if (res.data.res_status_code == 0) {
          this.lists = res.data.res_content.data_list
          let list = res.data.res_content.data_list
          if (list[0].bl_shop_name_Lists) {
            this.show_shopData = true
            this.shopData = list[0].bl_shop_name_Lists
          }
          if (list[0].bl_Customer_Subject_Lists) {
            this.show_customMainData = true
            this.customMainData = list[0].bl_Customer_Subject_Lists
          }
          if (list[0].bl_Customer_Net_Name_Lists) {
            this.show_netNameData = true
            this.netNameData = list[0].bl_Customer_Net_Name_Lists
          }
          if (list[0].bl_customer_mobile_Lists) {
            this.show_phoneData = true
            this.phoneData = list[0].bl_customer_mobile_Lists
          }
          if (list[0].bl_receiving_address_Lists) {
            this.show_receiveAddressData = true
            this.receiveAddressData = list[0].bl_receiving_address_Lists
          }
          if (list[0].bl_wwid_Lists) {
            this.show_wangIdData = true
            this.wangIdData = list[0].bl_wwid_Lists
          }
          if (list[0].bl_shop_link_Lists) {
            this.show_shopLinkData = true
            this.shopLinkData = list[0].bl_shop_link_Lists
          }
          if (list[0].brand_product_dimension === 0) {
            // 部分品牌
            this.showBrand = 0
            if (list[0].brand_and_goods_list) {
              this.brandTags = list[0].brand_and_goods_list
            }
          } else if (list[0].brand_product_dimension === 1) {
            // 部分商品
            this.showBrand = 1
            if (list[0].brand_and_goods_list) {
              this.goodsTags = list[0].brand_and_goods_list
            }
          } else {
            // 全品牌
            this.showBrand = 2
          }

          this.blacklist_reason = list[0].blacklist_reason
          // 权限控制
          this.is_audit = list[0].is_audit
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    // 动态组件进入到添加/编辑组件
    edit(url) {
      this.visible = false
      this.url = resolve => require([`./${url}.vue`], resolve)
    },
    // 确认--从草稿状态进入到待审核
    submit() {
      this.$confirm('确认后状态将变成待审核，则该规则不能再进行修改，是否进行确认操作?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.CreateBlackList()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '取消'
          })
        })
    },
    // 审批状态---从草稿到待审核状态
    CreateBlackList() {
      this.loading = true
      let params = {
        modular_key: 'fx_blacklist_apply',
        id: this.row.id,
        remark: this.row.blacklist_reason
      }
      CreateBlackListJJFlow(params).then(res => {
        this.loading = false
        if (res.data.res_status_code == 0) {
          this.visible = false
          this.$parent.getList()
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    // 待审核状态下通过审核
    allowProve() {
      this.$confirm('确认后则通过审核,该黑名单规则及时生效，生效后则不能进行驳回操作！是否进行确认操作?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.ApprovalBlackList()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '取消'
          })
        })
    },

    // 待审核状态的通过审批
    ApprovalBlackList() {
      let params = {
        modular_key: 'fx_blacklist_apply',
        id: this.row.id,
        remark: this.row.blacklist_reason
      }
      ApprovalBlackList(params).then(res => {
        if (res.data.res_status_code == 0) {
          this.visible = false
          this.$parent.getList()
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    //
    //  待审核状态驳回审批
    rejectProve() {
      this.$confirm('确定驳回吗？是否进行确认操作?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.RejectBlackList()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '取消'
          })
        })
    },
    // 待审核状态驳回审批
    RejectBlackList() {
      let params = {
        modular_key: 'fx_blacklist_apply',
        id: this.row.id,
        remark: this.row.blacklist_reason
      }
      RejectBlackList(params).then(res => {
        if (res.data.res_status_code == 0) {
          this.visible = false
          this.$message.success('驳回成功')
          this.$parent.getList()
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    // 已经审核页面的停用
    stop() {
      this.$confirm('停用后，该黑名单规则即刻失效？是否进行停用操作?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.ReCall1()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '取消'
          })
        })
    },
    // 已审核状态停用操作
    ReCall1() {
      let params = {
        deleted: this.lists[0].deleted,
        create_time: this.lists[0].create_time,
        blacklist_no: this.lists[0].blacklist_no,
        blacklist_reason: this.lists[0].blacklist_reason,
        blacklist_md5: this.lists[0].blacklist_md5,
        id: this.lists[0].id,
        create_user_id: this.lists[0].create_user_id
      }
      ReCall(params).then(res => {
        if (res.data.res_status_code == 0) {
          this.visible = false
          // this.$message.success('驳回成功')
          this.$parent.getList()
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    }
  }
}
</script>
<style scoped lang='scss'>
.tag {
  // margin-left: 68px;
  margin-top: 12px;
  border: 1px solid #ccc;
  width: 637px;
  height: 177px;
  overflow: auto;
}
.shop_table {
  margin-top: 8px;
}
.aaa {
  width: 290px;
  height: 200px;
  overflow: auto;
}
</style>