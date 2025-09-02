<template>
  <div v-if="visible" id="launchArea" class="launchArea">
    <el-dialog :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false" title="黑名单设置">
      <div class="title">店铺名称、主体、网名、地址、电话的信息加入黑名单后，将无法添加分销客商、无法进行分销下单、样品下单。旺旺ID、店铺链接，将无法进行品牌授权。</div>
      <el-form ref="form" :model="form" :rules="rules">
        <el-form-item label="设置维度" label-width="110px">
          <el-radio-group v-trim v-model="form.blacklist_type" @change="changeRadio()">
            <el-radio :label="0">店铺名称</el-radio>
            <el-radio :label="2">客户网名</el-radio>
            <el-radio :label="1">客户主体</el-radio>
            <el-radio :label="4">收货地址</el-radio>
            <el-radio :label="3">收货电话</el-radio>
            <el-radio :label="5">旺旺ID</el-radio>
            <el-radio :label="6">店铺链接</el-radio>
          </el-radio-group>
        </el-form-item>
        <!-- 店铺名称 -->
        <el-form-item v-if="form.blacklist_type === 0 || showAll === 1" label="店铺名称" label-width="110px">
          <div>
            (已选择{{ shopDataSelection.length }}个)
            <a style="color: blue" @click="chooseShop('chooseShop', 0)">选择店铺</a>
            <a style="color: blue" @click="addShopName('addShop', 0)">手动添加店铺名称</a>
          </div>
          <el-table
            v-if="form.blacklist_type === 0 || showAll === 1"
            key="shopData"
            ref="shopData"
            :data="shopData"
            :row-style="rowStyle"
            :show-header="false"
            border
            class="shop_table"
            highlight-current-row
            max-height="180"
            @selection-change="selectShopData"
          >
            <el-table-column type="selection" width="30"/>
            <el-table-column prop="seller_shop">
              <template slot-scope="scope">{{ scope.row.seller_shop }}</template>
            </el-table-column>
          </el-table>
        </el-form-item>

        <!-- 客户网名 -->
        <el-form-item v-if="form.blacklist_type === 2 || showAll === 1" label="客户网名" label-width="110px">
          <div>
            (已选择{{ netNameDataSelection.length }}个)
            <a style="color: blue" @click="chooseNetName('chooseShop', 2)">选择客户网名</a>
          </div>
          <el-table
            v-if="form.blacklist_type === 2 || showAll === 1"
            ref="netNameData"
            key="netNameData"
            :data="netNameData"
            :row-style="rowStyle"
            :show-header="false"
            border
            class="shop_table"
            highlight-current-row
            max-height="180"
            @selection-change="selectNetNameData"
          >
            <el-table-column type="selection" width="30"/>
            <el-table-column prop="seller_nickname">
              <el-table-column prop="name">
                <template slot-scope="scope">{{ scope.row.seller_nickname }}({{ scope.row.seller_shop }})</template>
              </el-table-column>
            </el-table-column>
          </el-table>
        </el-form-item>

        <!-- 客户主体 -->
        <el-form-item v-if="form.blacklist_type === 1 || showAll === 1" label="客户主体" label-width="110px">
          <div>
            (已选择{{ customMainDataSelection.length }}个)
            <a style="color: blue" @click="chooseCustomMain('chooseShop', 1)">选择客户主体</a>
          </div>
          <el-table
            v-if="form.blacklist_type === 1 || showAll === 1"
            ref="customMainData"
            key="customMainData"
            :data="customMainData"
            :row-style="rowStyle"
            :show-header="false"
            border
            class="shop_table"
            highlight-current-row
            max-height="180"
            @selection-change="selectCustomMainData"
          >
            <el-table-column type="selection" width="30"/>
            <el-table-column prop="name">
              <template slot-scope="scope">{{ scope.row.name }}({{ scope.row.seller_shop }})</template>
            </el-table-column>
          </el-table>
        </el-form-item>

        <!-- 收货地址 -->
        <el-form-item v-if="form.blacklist_type === 4 || showAll === 1" label="收货地址" label-width="110px">
          <div>
            (已选择{{ receiveAddressDataSelection.length }}个)
            <a style="color: blue" @click="AddReceiveAddress('addAddress', 4)">手动添加收货地址</a>
          </div>
          <el-table
            ref="receiveAddressData"
            key="receiveAddressData"
            :data="receiveAddressData"
            :row-style="rowStyle"
            :show-header="false"
            border
            class="shop_table"
            highlight-current-row
            max-height="180"
            @selection-change="selectReceiveAddressData"
          >
            <el-table-column type="selection" width="30"/>
            <el-table-column prop="name">
              <template slot-scope="scope">
                <span>
                  <span>
                    {{ scope.row.receiver_address }}
                  </span>
                  <span v-if="scope.row.seller_shop">({{ scope.row.seller_shop }})</span>
                </span>
                <span v-if="!scope.row.seller_shop"><a style="color: blue" @click="editReceiveAddress('addAddress', 4, scope.row, scope)">编辑</a></span>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>

        <!-- 收货电话 -->
        <el-form-item v-if="form.blacklist_type === 3 || showAll === 1" label="收货电话" label-width="110px">
          <div>
            (已选择{{ phoneSelection.length }}个)
            <a style="color: blue" @click="AddPhone('addPhone', 3)">手动添加收货电话</a>
          </div>
          <el-table
            ref="phoneData"
            key="phoneData"
            :data="phoneData"
            :row-style="rowStyle"
            :show-header="false"
            border
            class="shop_table"
            highlight-current-row
            max-height="180"
            @selection-change="selectPhoneData"
          >
            <el-table-column type="selection" width="30"/>
            <el-table-column prop="receiver_phone">
              <template slot-scope="scope">
                <span>
                  <span>
                    {{ scope.row.receiver_phone }}
                  </span>
                  <span v-if="scope.row.seller_shop">({{ scope.row.seller_shop }})</span>
                </span>
                <span v-if="!scope.row.seller_shop"><a style="color: blue" @click="editPhone('addPhone', 3, scope.row, scope)">编辑</a></span>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>

        <!-- 旺旺ID -->
        <el-form-item v-if="form.blacklist_type === 5 || showAll === 1" label="旺旺ID" label-width="110px">
          <div>
            (已选择{{ wangIdSelection.length }}个)
            <a style="color: blue" @click="AddWangId('addWangId', 5)">手动添加旺旺ID</a>
          </div>
          <el-table
            ref="wangIdData"
            key="wangIdData"
            :data="wangIdData"
            :row-style="rowStyle"
            :show-header="false"
            border
            class="shop_table"
            highlight-current-row
            max-height="180"
            @selection-change="selectWangIdData"
          >
            <el-table-column type="selection" width="30"/>
            <el-table-column prop="wwid">
              <template slot-scope="scope">
                <span>
                  <span>
                    {{ scope.row.wwid }}
                  </span>
                  <span v-if="scope.row.seller_shop">({{ scope.row.seller_shop }})</span>
                </span>
                <span v-if="!scope.row.seller_shop"><a style="color: blue" @click="editWangId('addWangId', 5, scope.row, scope)">编辑</a></span>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>

        <!-- 店铺链接 -->
        <el-form-item v-if="form.blacklist_type === 6 || showAll === 1" label="店铺链接" label-width="110px">
          <div>
            (已选择{{ shopLinkSelection.length }}个)
            <a style="color: blue" @click="AddShopLink('addShopLink', 6)">手动添加店铺链接</a>
          </div>
          <el-table
            ref="shopLinkData"
            key="shopLinkData"
            :data="shopLinkData"
            :row-style="rowStyle"
            :show-header="false"
            border
            class="shop_table"
            highlight-current-row
            max-height="180"
            @selection-change="selectShopLinkData"
          >
            <el-table-column type="selection" width="30"/>
            <el-table-column prop="seller_shop_shop_link">
              <template slot-scope="scope">
                <span>
                  <span>
                    {{ scope.row.seller_shop_shop_link }}
                  </span>
                  <span v-if="scope.row.seller_shop">({{ scope.row.seller_shop }})</span>
                </span>
                <span v-if="!scope.row.seller_shop"><a style="color: blue" @click="editShopLink('addShopLink', 6, scope.row, scope)">编辑</a></span>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>
        <el-form-item>
          <span class="indexImg">
            <span>设置品牌/商品</span>
          </span>
          <el-radio-group v-trim v-model="form.brand_product_dimension" @change="changeRadio_product()">
            <el-radio :label="0">指定品牌</el-radio>
            <el-radio :label="1">指定商品</el-radio>
            <el-radio :label="2">全品牌</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item v-if="form.brand_product_dimension === 0" label="添加品牌" label-width="110px">
          <div>
            (已选择{{ brandTags.length }}个)
            <a style="color: blue" @click="chooseBand('chooseShop', 7)">选择品牌</a>
          </div>
          <div class="tag">
            <el-tag v-for="item in brandTags" :key="item.brand_code" closable style="margin: 5px" @close="bandClose(item)">
              {{ item.brand_name }}
            </el-tag>
          </div>
        </el-form-item>
        <!-- 添加商品 -->
        <el-form-item v-if="form.brand_product_dimension === 1" label="添加商品" label-width="110px">
          <div>
            (已选择{{ goodsVal.length }}个)
            <a style="color: blue" @click="chooseGoods('chooseShop', 8)">选择商品</a>
          </div>
          <div class="tag">
            <el-tag v-for="item in goodsTags" :key="item.brand_name" closable style="margin: 5px" @close="goodsClose(item)">
              <el-popover placement="top-start" title="详情" trigger="hover" width="300">
                <div class="aaa">
                  <el-tag v-for="(itemChild, indexChild) in item.goods_list" :key="indexChild" class="content_btn">
                    {{ itemChild.goods_no? itemChild.goods_no :itemChild }}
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
        <el-form-item label="录入黑名单原因" label-width="110px" prop="blacklist_reason">
          <el-input v-trim v-model="form.blacklist_reason" :rows="4" placeholder="输入录入黑名单的原因" class="filter-item" type="textarea" style="width: 691px" />
        </el-form-item>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取 消</el-button>
        <el-button type="primary" @click="submit('form')">确 定</el-button>
      </div>

      <!-- 添加信息动态组件 -->
      <component ref="addAlert" :is="url" :rows-arr="rowsArr" :row="row" :choose-type="chooseType" :table-type="tableType" :son-add-all="addAll_flag" @transData="transData" />
    </el-dialog>
  </div>
</template>

<script>
import { deepClone } from '@/utils/index'
import Item from '../../layout/components/Sidebar/Item.vue'
import {
  AddBlackList, // 新增黑名单
  EditBlack, // 编辑黑名单
  SearchFxByShop // 通过店铺，客户主体，或者客户网名查询关联的信息
} from '@/api/blackList/BlacklistManagement'
export default {
  name: 'Add',
  components: {
    Item
    // 组件的引用
  },
  props: {
    // 父辈向子辈传参
    lists: {
      type: Array,
      default: Array
    }
  },
  data() {
    return {
      visible: false,
      rowStyle: { height: '30px' },
      // 传到组件里的值
      rowsArr: [],
      row: {},
      /**
       *   是否展示全部信息
       *  0 不展示  1 展示
       */
      showAll: 0,
      form: {
        blacklist_type: 0,
        brand_product_dimension: 0,
        blacklist_reason: ''
      },
      // 选择店铺的表格
      shopData: [],
      shopDataSelection: [],
      // 客户网名
      netNameData: [],
      netNameDataSelection: [],
      // 客户主体
      customMainData: [],
      customMainDataSelection: [],
      // 收货地址
      receiveAddressData: [],
      receiveAddressDataSelection: [],
      // 收货电话
      phoneData: [],
      phoneSelection: [],
      // 旺旺ID
      wangIdData: [],
      wangIdSelection: [],
      // 店铺链接
      shopLinkData: [],
      shopLinkSelection: [],
      url: '',
      // 类型
      chooseType: 0,
      tableType: 0,
      brandTags: [],
      goodsTags: [],
      // 用来接收选择商品之后没有被处理的数据，和传到组件的数据
      goodsVal: [],
      phoneDataArr: [],
      receiveAddressDataArr: [],
      brandArr: [],
      goodsArr: [],
      // 提交时候组装变量所需要的变量
      bl_shop_name_Lists: [],
      bl_Customer_Subject_Lists: [],
      bl_Customer_Net_Name_Lists: [],
      bl_customer_mobile_Lists: [],
      bl_receiving_address_Lists: [],
      bl_wwid_Lists: [],
      bl_shop_link_Lists: [],
      brand_and_goods_list: [],
      // 新增标识  0-新增  1-编辑
      edit: 0,
      addAll_flag: '',
      rowIndex: null,
      old_blacklist_type: null,
      old_brand_product_dimension: null,
      rules: {
        blacklist_reason: [{ required: true, message: '录入黑名单原因', trigger: 'blur' }]
      }
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测店铺维度的切换变化
    'form.blacklist_type': {
      handler: function(newVal, oldVal) {
        this.old_blacklist_type = oldVal
      },
      deep: true
    },
    'form.brand_product_dimension': {
      handler: function(newVal, oldVal) {
        // 切换品牌和商品维度清空数据
        this.old_brand_product_dimension = oldVal
      },
      deep: true
    }
  },
  created() {
    // 实例被创建之后时干些事情
    // this.showAll = 1
  },
  mounted() {
    // 页面进入时加载内容时干些事情
    this.visible = true

    if (Object.keys(this.lists).length !== 0) {
      // 这里是编辑的
      this.edit = 1
      if (this.lists[0].bl_shop_name_Lists) {
        // 在这里调用接口根据店铺名称去查询关联的数据
        const params = {
          bl_shop_name_Lists: this.lists[0].bl_shop_name_Lists
        }
        SearchFxByShop(params).then(res => {
          if (res.data.res_status_code === '0') {
            this.shopData = res.data.res_content
            setTimeout(() => {
              this.$refs.shopData.toggleAllSelection()
            }, 50)
          }
        })
      }

      if (this.lists[0].bl_Customer_Subject_Lists) {
        this.showAll = 1
        // 在这里调用接口根据客户主体去查询关联的数据
        const params = {
          bl_Customer_Subject_Lists: this.lists[0].bl_Customer_Subject_Lists
        }
        SearchFxByShop(params).then(res => {
          if (res.data.res_status_code === '0') {
            this.customMainData = res.data.res_content
            setTimeout(() => {
              this.$refs.customMainData.toggleAllSelection()
            }, 50)
          }
        })
      }

      if (this.lists[0].bl_Customer_Net_Name_Lists) {
        this.showAll = 1
        // 在这里调用接口根据客户网名去查询关联的数据
        const params = {
          bl_Customer_Net_Name_Lists: this.lists[0].bl_Customer_Net_Name_Lists
        }
        SearchFxByShop(params).then(res => {
          if (res.data.res_status_code === '0') {
            this.netNameData = res.data.res_content
            setTimeout(() => {
              this.$refs.netNameData.toggleAllSelection()
            }, 50)
          }
        })
      }

      if (this.lists[0].bl_receiving_address_Lists) {
        this.showAll = 1
        this.receiveAddressData = this.lists[0].bl_receiving_address_Lists
        setTimeout(() => {
          this.$refs.receiveAddressData.toggleAllSelection()
        }, 50)
      }

      if (this.lists[0].bl_customer_mobile_Lists) {
        this.showAll = 1
        this.phoneData = this.lists[0].bl_customer_mobile_Lists
        setTimeout(() => {
          this.$refs.phoneData.toggleAllSelection()
        }, 50)
      }

      if (this.lists[0].bl_wwid_Lists) {
        this.showAll = 1
        this.wangIdData = this.lists[0].bl_wwid_Lists
        setTimeout(() => {
          this.$refs.wangIdData.toggleAllSelection()
        }, 50)
      }

      if (this.lists[0].bl_shop_link_Lists) {
        this.showAll = 1
        this.shopLinkData = this.lists[0].bl_shop_link_Lists
        setTimeout(() => {
          this.$refs.shopLinkData.toggleAllSelection()
        }, 50)
      }

      this.form.brand_product_dimension = this.lists[0].brand_product_dimension
      if (this.lists[0].brand_product_dimension === 0) {
        // 部分品牌
        if (this.lists[0].brand_and_goods_list) {
          this.brandTags = this.lists[0].brand_and_goods_list
          this.brandArr = this.lists[0].brand_and_goods_list
          // this.goodsVal = this.lists[0].brand_and_goods_list
        }
      } else if (this.lists[0].brand_product_dimension === 1) {
        // 部分商品
        setTimeout(() => {
          if (this.lists[0].brand_and_goods_list) {
            this.goodsTags = this.lists[0].brand_and_goods_list
            this.goodsArr = this.lists[0].brand_and_goods_list
            // 组装数据回显到选择商品的表格中
            this.goodsVal = []
            this.goodsTags.forEach(pItem => {
              pItem.goods_list.forEach(item => {
                const goodsObject = {
                  brand_code: pItem.brand_code,
                  brand_name: pItem.brand_name,
                  goods_no: item.goods_no
                }
                this.goodsVal.push(goodsObject)
              })
            })
          }
        }, 50)
      }
      this.form.blacklist_reason = this.lists[0].blacklist_reason
    }
    // this.SearchFxByShop()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    changeRadio() {
      if (
        this.shopData.length ||
        this.netNameData.length ||
        this.customMainData.length ||
        this.wangIdData.length ||
        this.shopLinkData.length ||
        this.phoneData.length ||
        this.receiveAddressData.length
      ) {
        this.$confirm('因维度不同，切换维度将会导致当前维度设置的信息全部清空！是否确定切换？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            this.showAll = 0
            // 清空表格数据
            this.shopData = []
            this.shopDataSelection = []
            this.netNameData = []
            this.netNameDataSelection = []
            this.customMainData = []
            this.customMainDataSelection = []
            // 清空旺旺id
            this.wangIdData = []
            this.wangIdSelection = []
            // 清空店铺链接
            this.shopLinkData = []
            this.shopLinkSelection = []
            // 清空电话
            this.phoneData = []
            this.phoneSelection = []
            // 清空收货地址
            this.receiveAddressData = []
            this.receiveAddressDataSelection = []
            // 切换品牌和商品维度清空数据
            this.brandTags = []
            this.goodsVal = []
            this.goodsTags = []
          })
          .catch(() => {
            this.form.blacklist_type = this.old_blacklist_type
          })
      }
    },

    changeRadio_product() {
      if (this.brandTags.length || this.goodsTags.length) {
        this.$confirm('因维度不同，切换维度将会导致当前维度设置的信息全部清空！是否确定切换？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            // 切换品牌和商品维度清空数据
            this.brandTags = []
            this.goodsVal = []
            this.goodsTags = []
          })
          .catch(() => {
            this.form.brand_product_dimension = this.old_brand_product_dimension
          })
      }
    },
    // 通过店铺，客户主体，或者客户网名查询关联的信息
    submit(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          // 设置品牌/商品必填项校验
          if (this.form.brand_product_dimension === 0) {
            if (this.brandTags.length === 0) {
              this.$message.error('请选选择品牌')
              return false
            }
          } else if (this.form.brand_product_dimension === 1) {
            if (this.goodsVal.length === 0) {
              this.$message.error('请选选择商品')
              return false
            }
          }
          // 组装数据
          // 组装店铺的数据
          this.bl_shop_name_Lists = []
          this.shopDataSelection.forEach(item => {
            const shopObject = {
              seller_shop: item.seller_shop,
              fx_seller_id: item.shopID
            }
            this.bl_shop_name_Lists.push(shopObject)
          })

          // 组装客户主体数据
          this.bl_Customer_Subject_Lists = []
          this.customMainDataSelection.forEach(item => {
            const shopObject = {
              name: item.name,
              seller_shop: item.seller_shop,
              fx_seller_id: item.shopID
            }
            this.bl_Customer_Subject_Lists.push(shopObject)
          })

          // 组装客户网名数据
          this.bl_Customer_Net_Name_Lists = []
          this.netNameDataSelection.forEach(item => {
            const shopObject = {
              seller_nickname: item.seller_nickname,
              seller_shop: item.seller_shop,
              fx_seller_id: item.shopID
            }
            this.bl_Customer_Net_Name_Lists.push(shopObject)
          })

          // 组装收货电话
          this.bl_customer_mobile_Lists = []
          this.phoneSelection.forEach(item => {
            // 对于手动添加的电话会出现没有值的情况
            const shopObject = {
              receiver_phone: item.receiver_phone,
              seller_shop: item.seller_shop ? item.seller_shop : '',
              fx_seller_id: item.shopID ? item.shopID : null
            }
            this.bl_customer_mobile_Lists.push(shopObject)
          })

          // 组装收货地址
          this.bl_receiving_address_Lists = []
          this.receiveAddressDataSelection.forEach(item => {
            // 对于手动添加的电话会出现没有值的情况
            const shopObject = {
              receiver_address: item.receiver_address,
              seller_shop: item.seller_shop ? item.seller_shop : '',
              fx_seller_id: item.shopID ? item.shopID : null
            }
            this.bl_receiving_address_Lists.push(shopObject)
          })

          // 组装wwid
          this.bl_wwid_Lists = []
          this.wangIdSelection.forEach(item => {
            // 对于手动添加的电话会出现没有值的情况
            const shopObject = {
              wwid: item.wwid,
              seller_shop: item.seller_shop ? item.seller_shop : '',
              fx_seller_id: item.shopID ? item.shopID : null
            }
            this.bl_wwid_Lists.push(shopObject)
          })

          // 组装店铺链接
          this.bl_shop_link_Lists = []
          this.shopLinkSelection.forEach(item => {
            // 对于手动添加的电话会出现没有值的情况
            const shopObject = {
              seller_shop_shop_link: item.seller_shop_shop_link,
              seller_shop: item.seller_shop ? item.seller_shop : '',
              fx_seller_id: item.shopID ? item.shopID : null
            }
            this.bl_shop_link_Lists.push(shopObject)
          })

          // 组装添加品牌或者商品数据
          this.brand_and_goods_list = []
          if (this.form.brand_product_dimension === 1) {
            // 这里是组装添加商品的数据

            this.brand_and_goods_list = this.goodsArr
          } else if (this.form.brand_product_dimension === 0) {
            // 这里是组装品牌的数据
            this.brand_and_goods_list = []
            this.brandArr.forEach(item => {
              const brandObject1 = {
                brand_product_dimension: 0,
                brand_name: item.brand_name,
                brand_code: item.brand_code
              }
              this.brand_and_goods_list.push(brandObject1)
            })
          } else if (this.form.brand_product_dimension === 2) {
            // 这里是全品牌的数据
            this.brand_and_goods_list = [{ brand_product_dimension: 2 }]
          }

          const params = {
            blacklist_reason: this.form.blacklist_reason,
            bl_shop_name_Lists: this.bl_shop_name_Lists,
            bl_Customer_Subject_Lists: this.bl_Customer_Subject_Lists,
            bl_Customer_Net_Name_Lists: this.bl_Customer_Net_Name_Lists,
            bl_customer_mobile_Lists: this.bl_customer_mobile_Lists,
            bl_receiving_address_Lists: this.bl_receiving_address_Lists,
            bl_wwid_Lists: this.bl_wwid_Lists,
            bl_shop_link_Lists: this.bl_shop_link_Lists,
            brand_and_goods_list: this.brand_and_goods_list
          }
          if (this.edit === 0) {
            // 新增黑名单
            AddBlackList(params).then(res => {
              if (res.data.res_status_code === '0') {
                this.visible = false
                this.$parent.getList()
                // this.$parent.$parent.$parent.getList()
              } else {
                this.$message.error(res.data.res_message)
              }
            })
          } else if (this.edit === 1) {
            params.id = this.lists[0].id
            params.brand_product_dimension = this.form.brand_product_dimension
            // 编辑黑名单
            EditBlack(params).then(res => {
              if (res.data.res_status_code === '0') {
                this.visible = false
                this.$parent.$parent.getList()
              } else {
                this.$message.error(res.data.res_message)
              }
            })
          }
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },

    // 方法
    /**
     *  维度--店铺
     */
    // 选择店铺
    // 点击添加按钮--弹出动态组件
    chooseShop(url, type) {
      // 类型是店铺
      this.tableType = 0
      this.chooseType = type
      this.rowsArr = this.shopDataSelection
      this.url = resolve => require([`./${url}.vue`], resolve)
    },
    // 选择店铺的表格的勾选
    selectShopData(val) {
      this.shopDataSelection = deepClone(val)
    },
    // 手动添加店铺名称
    //

    addShopName(url, type) {
      this.rowIndex = null
      this.row = {}
      this.chooseType = type
      this.url = resolve => require([`./${url}.vue`], resolve)
    },
    /**
     *  维度--客户网名
     */
    // 选择客户网名

    // 客户网名的表格的勾选
    // 点击添加按钮--弹出动态组件
    chooseNetName(url, type) {
      // 类型是店铺
      this.tableType = 0
      this.chooseType = type
      this.rowsArr = this.netNameDataSelection
      this.url = resolve => require([`./${url}.vue`], resolve)
    },
    selectNetNameData(val) {
      this.netNameDataSelection = deepClone(val)
      // this.rowsArr = this.netNameDataSelection
    },
    /**
     *  维度--客户主体
     */
    // 选择客户主体
    // 点击添加按钮--弹出动态组件
    chooseCustomMain(url, type) {
      // 类型是店铺
      this.tableType = 0
      this.chooseType = type
      this.rowsArr = this.customMainDataSelection
      this.url = resolve => require([`./${url}.vue`], resolve)
    },

    // 客户主体的表格的勾选
    selectCustomMainData(val) {
      this.customMainDataSelection = deepClone(val)
    },
    /**
     *  维度--收货地址
     */
    AddReceiveAddress(url, type) {
      this.rowIndex = null
      this.row = {}
      this.chooseType = type
      this.url = resolve => require([`./${url}.vue`], resolve)
    },
    // 编辑收货地址
    editReceiveAddress(url, type, row, $val) {
      this.chooseType = type
      this.row = row
      // 获取到当前的index值
      this.rowIndex = $val.$index
      this.url = resolve => require([`./${url}.vue`], resolve)
    },
    // 收货地址的表格的勾选
    selectReceiveAddressData(val) {
      this.receiveAddressDataSelection = val
    },
    /**
     *  维度--收货电话
     */
    AddPhone(url, type) {
      // 清楚数据，防止数据污染
      this.rowIndex = null
      this.row = {}
      this.chooseType = type
      this.url = resolve => require([`./${url}.vue`], resolve)
    },
    // 收货电话的表格的勾选
    selectPhoneData(val) {
      this.phoneSelection = val
    },
    // 编辑收货电话
    editPhone(url, type, row, $val) {
      this.chooseType = type
      this.row = row
      // 获取到当前的index值
      this.rowIndex = $val.$index
      this.url = resolve => require([`./${url}.vue`], resolve)
    },
    /**
     *  维度--旺旺ID
     */
    AddWangId(url, type) {
      this.rowIndex = null
      this.row = {}
      this.chooseType = type
      this.url = resolve => require([`./${url}.vue`], resolve)
    },
    // 编辑旺旺id
    editWangId(url, type, row, $val) {
      this.chooseType = type
      this.row = row
      // 获取到当前的index值
      this.rowIndex = $val.$index
      this.url = resolve => require([`./${url}.vue`], resolve)
    },
    // 旺旺id的表格的勾选
    selectWangIdData(val) {
      this.wangIdSelection = val
    },

    /**
     *  维度--店铺链接
     */
    AddShopLink(url, type) {
      this.rowIndex = null
      this.row = {}
      this.chooseType = type
      this.url = resolve => require([`./${url}.vue`], resolve)
    },
    // 编辑店铺链接
    editShopLink(url, type, row, $val) {
      this.chooseType = type
      this.row = row
      // 获取到当前的index值
      this.rowIndex = $val.$index
      this.url = resolve => require([`./${url}.vue`], resolve)
    },
    // 店铺链接的表格的勾选
    selectShopLinkData(val) {
      this.shopLinkSelection = val
    },

    // 接收传过来的数据
    transData(val) {
      // 获取子组件的值
      this.addAll_flag = this.$refs.addAlert.addAll_flag
      // 如果是添加全部数据，就默认展示全部信息

      if (this.addAll_flag === 1) {
        this.showAll = 1
      }
      if (this.chooseType === 0) {
        // 店铺信息
        // 手动添加的是否有其他信息
        this.other_flag = this.$refs.addAlert.other_flag
        if (this.other_flag === 0) {
          if (this.rowIndex === null) {
            this.shopData.push(val)
            this.shopData = this.unique(this.shopData)
            this.$refs.shopData.toggleAllSelection()
          }
        }

        if (this.addAll_flag === 0) {
          // this.shopData = val

          val.forEach(item => {
            this.shopData.push(item)
          })
          this.shopData = this.unique(this.shopData)
          this.$refs.shopData.toggleAllSelection()
        } else if (this.addAll_flag === 1) {
          // this.shopData = val
          // 收货电话
          this.phoneDataArr = deepClone(val)
          // 收货地址
          this.receiveAddressDataArr = deepClone(val)
          val.forEach(item => {
            this.shopData.push(item)
            this.netNameData.push(item)
            this.customMainData.push(item)
            // 旺旺id
            if (item.wwid) {
              this.wangIdData.push(item)
            }
            // 店铺链接
            if (item.seller_shop_shop_link) {
              this.shopLinkData.push(item)
            }
          })
          // 数组去重
          this.shopData = this.unique(this.shopData)
          this.netNameData = this.unique(this.netNameData)
          this.customMainData = this.unique(this.customMainData)
          this.wangIdData = this.unique(this.wangIdData)
          this.shopLinkData = this.unique(this.shopLinkData)
          /**
           *  收货电话
           *  同一个item,里面会有多条电话信息，需要分割出来循环展示
           *  收货地址也是同样的操作
           */
          this.chunkObj(this.phoneDataArr).forEach(item => {
            this.phoneData.push(item)
          })
          // 根据两个字段进行去重
          this.phoneData = this.dupRemoval(this.phoneData)
          // 收货地址数据的处理
          this.chunkAddress(this.receiveAddressDataArr).forEach(item => {
            this.receiveAddressData.push(item)
          })
          // 根据两个字段进行去重
          this.receiveAddressData = this.dupRemovalAddress(this.receiveAddressData)

          // 默认勾选店铺数据
          this.toggleAllSelection()
        }
      } else if (this.chooseType === 2) {
        // 客户网名
        // this.netNameData = val
        // this.$refs.netNameData.toggleAllSelection()
        if (this.addAll_flag === 0) {
          this.netNameData = val
          this.$refs.netNameData.toggleAllSelection()
        } else if (this.addAll_flag === 1) {
          this.netNameData = val
          // 收货电话
          this.phoneDataArr = deepClone(val)
          // 收货地址
          this.receiveAddressDataArr = deepClone(val)
          val.forEach(item => {
            this.shopData.push(item)
            this.customMainData.push(item)
            // 旺旺id
            if (item.wwid) {
              this.wangIdData.push(item)
            }
            // 店铺链接
            if (item.seller_shop_shop_link) {
              this.shopLinkData.push(item)
            }
          })
          // 数组去重
          this.customMainData = this.unique(this.customMainData)
          this.shopData = this.unique(this.shopData)
          this.wangIdData = this.unique(this.wangIdData)
          this.shopLinkData = this.unique(this.shopLinkData)
          this.chunkObj(this.phoneDataArr).forEach(item => {
            this.phoneData.push(item)
          })
          // 根据两个字段进行去重
          this.phoneData = this.dupRemoval(this.phoneData)

          // 收货地址数据的处理
          this.chunkAddress(this.receiveAddressDataArr).forEach(item => {
            this.receiveAddressData.push(item)
          })
          // 根据两个字段进行去重
          this.receiveAddressData = this.dupRemovalAddress(this.receiveAddressData)
          // 默认勾选店铺数据
          this.toggleAllSelection()
        }
      } else if (this.chooseType === 1) {
        // 客户主体
        if (this.addAll_flag === 0) {
          this.customMainData = val
          this.$refs.customMainData.toggleAllSelection()
        } else if (this.addAll_flag === 1) {
          this.customMainData = val
          // 收货电话
          this.phoneDataArr = deepClone(val)
          // 收货地址
          this.receiveAddressDataArr = deepClone(val)
          val.forEach(item => {
            this.shopData.push(item)
            this.netNameData.push(item)
            // 旺旺id
            if (item.wwid) {
              this.wangIdData.push(item)
            }
            // 店铺链接
            if (item.seller_shop_shop_link) {
              this.shopLinkData.push(item)
            }
          })
          // 数组去重
          this.shopData = this.unique(this.shopData)
          this.netNameData = this.unique(this.netNameData)
          this.wangIdData = this.unique(this.wangIdData)
          this.shopLinkData = this.unique(this.shopLinkData)
          /**
           *  收货电话
           *  同一个item,里面会有多条电话信息，需要分割出来循环展示
           *  收货地址也是同样的操作
           */
          this.chunkObj(this.phoneDataArr).forEach(item => {
            this.phoneData.push(item)
          })
          // 根据两个字段进行去重
          this.phoneData = this.dupRemoval(this.phoneData)
          // 收货地址数据的处理
          this.chunkAddress(this.receiveAddressDataArr).forEach(item => {
            this.receiveAddressData.push(item)
          })
          // 根据两个字段进行去重
          this.receiveAddressData = this.dupRemovalAddress(this.receiveAddressData)
          // 默认勾选店铺数据
          this.toggleAllSelection()
        }
      } else if (this.chooseType === 3) {
        // 从收货电话传过来的数据
        /**
         * 如果没有其他信息就直接把该条数据插入到父组件的表格中
         *  other_flag 0  没有其他信息
         *  other_flag 1  有其他信息
         */
        this.other_flag = this.$refs.addAlert.other_flag
        if (this.other_flag === 0) {
          // 没有信息，新的电话号码
          // 先把rowIndex设为null 如果index有值，就修改当前的信息，如果rowIndex为null,就直接新增插入
          if (this.rowIndex === null) {
            this.phoneData.push(val)
          } else {
            const $rowVal = this.phoneData[this.rowIndex]
            this.phoneData[this.rowIndex].receiver_phone = val.receiver_phone
            this.$set(this.phoneData, this.rowIndex, $rowVal)
            // 清除数据，防止数据污染
            this.rowIndex = null
            this.row = {}
          }
          this.$refs.phoneData.toggleAllSelection()
        } else if (this.other_flag === 1) {
          // this.phoneData.push(val)
          // 有其他信息，循环插入到号码表格中去
          if (this.addAll_flag === 0) {
            // 仅仅只是添加号码的数据
            val.forEach(item => {
              this.phoneData.push(item)
            })
            // 在这里不能用店铺的唯一性进行去重
            this.phoneData = this.unique(this.phoneData)
            // 默认电话全部勾选
            this.$refs.phoneData.toggleAllSelection()
          } else if (this.addAll_flag === 1) {
            // 默认去添加全部信息
            // this.shopData.push(val)
            // 收货地址
            this.receiveAddressDataArr = deepClone(val)
            val.forEach(item => {
              this.shopData.push(item)
              this.netNameData.push(item)
              this.customMainData.push(item)
              this.phoneData.push(item)
              this.wangIdData.push(item)
              this.shopLinkData.push(item)
            })
            // 数组去重
            this.shopData = this.unique(this.shopData)
            this.netNameData = this.unique(this.netNameData)
            this.wangIdData = this.unique(this.wangIdData)
            this.shopLinkData = this.unique(this.shopLinkData)
            this.customMainData = this.unique(this.customMainData)
            this.phoneData = this.unique(this.phoneData)

            this.chunkAddress(this.receiveAddressDataArr).forEach(item => {
              this.receiveAddressData.push(item)
            })
            // 根据两个字段进行去重
            this.receiveAddressData = this.dupRemovalAddress(this.receiveAddressData)
            // 默认勾选店铺数据
            this.toggleAllSelection()
          }
        }
      } else if (this.chooseType === 4) {
        // 收货地址
        this.other_flag = this.$refs.addAlert.other_flag
        if (this.other_flag === 0) {
          // 没有收货地址，直接插入
          // this.receiveAddressData.push(val)

          // 先把rowIndex设为null 如果index有值，就修改当前的信息，如果rowIndex为null,就直接新增插入
          if (this.rowIndex === null) {
            this.receiveAddressData.push(val)
          } else {
            const $rowVal = this.receiveAddressData[this.rowIndex]
            this.receiveAddressData[this.rowIndex].receiver_address = val.receiver_address
            this.receiveAddressData[this.rowIndex].province_name = val.province_name
            this.receiveAddressData[this.rowIndex].city_name = val.city_name
            this.receiveAddressData[this.rowIndex].county_name = val.county_name
            this.receiveAddressData[this.rowIndex].detail_address = val.detail_address

            this.$set(this.receiveAddressData, this.rowIndex, $rowVal)
            // 清楚数据，防止数据污染
            this.rowIndex = null
            this.row = {}
          }

          this.$refs.receiveAddressData.toggleAllSelection()
        } else if (this.other_flag === 1) {
          // this.phoneData.push(val)
          // 有其他信息，循环插入到号码表格中去
          if (this.addAll_flag === 0) {
            // 仅仅只是添加号码的数据
            val.forEach(item => {
              this.receiveAddressData.push(item)
            })

            this.receiveAddressData = this.unique(this.receiveAddressData)

            // 默认收货地址全部勾选
            this.$refs.receiveAddressData.toggleAllSelection()
          } else if (this.addAll_flag === 1) {
            // 默认去添加全部信息
            // this.shopData.push(val)
            // 收货地址
            // this.receiveAddressDataArr = deepClone(val)
            this.phoneDataArr = deepClone(val)
            val.forEach(item => {
              this.shopData.push(item)
              this.netNameData.push(item)
              this.customMainData.push(item)
              // this.phoneData.push(item)
              this.wangIdData.push(item)
              this.shopLinkData.push(item)
              this.receiveAddressData.push(item)
            })
            // 数组去重
            this.shopData = this.unique(this.shopData)
            this.netNameData = this.unique(this.netNameData)
            this.wangIdData = this.unique(this.wangIdData)
            this.shopLinkData = this.unique(this.shopLinkData)
            this.customMainData = this.unique(this.customMainData)
            this.receiveAddressData = this.unique(this.receiveAddressData)
            // this.phoneData = this.unique(this.phoneData)

            this.chunkObj(this.phoneDataArr).forEach(item => {
              this.phoneData.push(item)
            })
            // 根据两个字段进行去重
            this.phoneData = this.dupRemoval(this.phoneData)

            // 默认勾选店铺数据
            this.toggleAllSelection()
          }
        }
      } else if (this.chooseType === 5) {
        // 旺旺ID
        this.other_flag = this.$refs.addAlert.other_flag
        if (this.other_flag === 0) {
          // 没有信息，新的旺旺，直接插入
          // 先把rowIndex设为null 如果index有值，就修改当前的信息，如果rowIndex为null,就直接新增插入
          if (this.rowIndex === null) {
            this.wangIdData.push(val)
          } else {
            const $rowVal = this.wangIdData[this.rowIndex]
            this.wangIdData[this.rowIndex].wwid = val.wwid
            this.$set(this.wangIdData, this.rowIndex, $rowVal)
            // 清楚数据，防止数据污染
            this.rowIndex = null
            this.row = {}
          }
          this.$refs.wangIdData.toggleAllSelection()
        } else if (this.other_flag === 1) {
          if (this.addAll_flag === 0) {
            // 仅仅只是添加旺旺id的数据
            val.forEach(item => {
              this.wangIdData.push(item)
            })
            // 默认旺旺id全部勾选
            this.$refs.wangIdData.toggleAllSelection()
          } else if (this.addAll_flag === 1) {
            // 默认去添加全部信息
            // this.shopData.push(val)
            // 收货地址
            this.receiveAddressDataArr = deepClone(val)
            // 收货电话
            this.phoneDataArr = deepClone(val)
            val.forEach(item => {
              this.shopData.push(item)
              this.netNameData.push(item)
              this.customMainData.push(item)
              // this.phoneData.push(item)
              this.wangIdData.push(item)
              this.shopLinkData.push(item)
            })
            // 数组去重
            this.shopData = this.unique(this.shopData)
            this.netNameData = this.unique(this.netNameData)
            this.wangIdData = this.unique(this.wangIdData)
            this.shopLinkData = this.unique(this.shopLinkData)
            this.customMainData = this.unique(this.customMainData)
            // this.phoneData = this.unique(this.phoneData)

            this.chunkObj(this.phoneDataArr).forEach(item => {
              this.phoneData.push(item)
            })
            // 根据两个字段进行去重
            this.phoneData = this.dupRemoval(this.phoneData)

            this.chunkAddress(this.receiveAddressDataArr).forEach(item => {
              this.receiveAddressData.push(item)
            })
            // 根据两个字段进行去重
            this.receiveAddressData = this.dupRemovalAddress(this.receiveAddressData)
            // 默认勾选店铺数据
            this.toggleAllSelection()
          }
        }
      } else if (this.chooseType === 6) {
        // 店铺链接

        this.other_flag = this.$refs.addAlert.other_flag
        if (this.other_flag === 0) {
          // 没有信息，新的店铺链接，直接插入
          // this.shopLinkData.push(val)

          // 先把rowIndex设为null 如果index有值，就修改当前的信息，如果rowIndex为null,就直接新增插入
          if (this.rowIndex === null) {
            this.shopLinkData.push(val)
          } else {
            const $rowVal = this.shopLinkData[this.rowIndex]
            this.shopLinkData[this.rowIndex].seller_shop_shop_link = val.seller_shop_shop_link
            this.$set(this.shopLinkData, this.rowIndex, $rowVal)
            // 清楚数据，防止数据污染
            this.rowIndex = null
            this.row = {}
          }
          this.$refs.shopLinkData.toggleAllSelection()
        } else if (this.other_flag === 1) {
          if (this.addAll_flag === 0) {
            // 仅仅只是添加店铺链接的数据
            val.forEach(item => {
              this.shopLinkData.push(item)
            })
            this.shopLinkData = this.unique(this.shopLinkData)
            // 默认店铺链接全部勾选
            this.$refs.shopLinkData.toggleAllSelection()
          } else if (this.addAll_flag === 1) {
            // 默认去添加全部信息
            // 收货地址
            this.receiveAddressDataArr = deepClone(val)
            // 收货电话
            this.phoneDataArr = deepClone(val)
            val.forEach(item => {
              this.shopData.push(item)
              this.netNameData.push(item)
              this.customMainData.push(item)
              this.wangIdData.push(item)
              this.shopLinkData.push(item)
            })
            // 数组去重
            this.shopData = this.unique(this.shopData)
            this.netNameData = this.unique(this.netNameData)
            this.wangIdData = this.unique(this.wangIdData)
            this.shopLinkData = this.unique(this.shopLinkData)
            this.customMainData = this.unique(this.customMainData)

            this.chunkObj(this.phoneDataArr).forEach(item => {
              this.phoneData.push(item)
            })
            // 根据两个字段进行去重
            this.phoneData = this.dupRemoval(this.phoneData)

            this.chunkAddress(this.receiveAddressDataArr).forEach(item => {
              this.receiveAddressData.push(item)
            })
            // 根据两个字段进行去重
            this.receiveAddressData = this.dupRemovalAddress(this.receiveAddressData)
            // 默认勾选店铺数据
            this.toggleAllSelection()
          }
        }
      } else if (this.chooseType === 7) {
        this.brandTags = val
        this.brandArr = []
        val.forEach(item => {
          const brandObject = {}
          brandObject.brand_name = item.brand_name
          brandObject.brand_code = item.brand_code
          brandObject.goods_no = item.goods_no
          this.brandArr.push(brandObject)
        })
      } else if (this.chooseType === 8) {
        /**
         *  需要对拿到的数据进行处理，把相同品牌的放在一起，goodsTags标签只显示品牌名称和该品牌名称下有多少商品
         *  在点击标签删除的时候需要把相同品牌的所有商品都删除完
         *  最后传到后台的值也是 goodsval
         */
        this.goodsVal = deepClone(val)
        var hash = {}
        var i = 0
        var res = []
        val.forEach(function(item) {
          var brand_name = item.brand_name
          hash[brand_name]
            ? res[hash[brand_name] - 1].goods_list.push(item.goods_no)
            : (hash[brand_name] =
                ++i &&
                res.push({
                  goods_list: [item.goods_no],
                  brand_name: brand_name,
                  brand_code: item.brand_code
                }))
        })
        this.goodsTags = deepClone(res)

        // 组装指定商品的数据
        this.goodsArr = []
        this.goodsTags.forEach(item => {
          const goods_list = []
          item.goods_list.forEach(itemChild => {
            goods_list.push({ goods_no: itemChild })
          })
          const goodsObject = {
            brand_product_dimension: 1,
            brand_code: item.brand_code,
            brand_name: item.brand_name,
            goods_list: goods_list
          }
          this.goodsArr.push(goodsObject)
        })
      }
    },
    // 根据两个字段去重---收货号码
    dupRemoval(arr) {
      // arr是传入的数组
      var nn = [...arr]
      const obj = {}
      const peon = nn.reduce((cur, next) => {
        // 根据 属性scac + 属性disPlayName 判断去重
        obj[next.seller_shop + next.receiver_phone] ? '' : (obj[next.seller_shop + next.receiver_phone] = true && cur.push(next))
        return cur
      }, []) // 设置cur默认类型为数组，并且初始值为空的数组
      return peon
    },
    // 根据两个字段去重---收货地址
    dupRemovalAddress(arr) {
      // arr是传入的数组
      var nn = [...arr]
      const obj = {}
      const peon = nn.reduce((cur, next) => {
        // 根据 属性scac + 属性disPlayName 判断去重
        obj[next.seller_shop + next.receiver_address] ? '' : (obj[next.seller_shop + next.receiver_address] = true && cur.push(next))
        return cur
      }, []) // 设置cur默认类型为数组，并且初始值为空的数组
      return peon
    },

    // 定义一个方法用来拆分电话号码
    chunkObj(list) {
      var newList = []
      for (let i = 0; i < list.length; i++) {
        if (list[i].receiver_phone) {
          if (list[i].receiver_phone.split(',').length > 1) {
            var a = list[i].receiver_phone.split(',')
            for (let j = 0; j < a.length; j++) {
              const item = this.deepClone(list[i])
              item.receiver_phone = a[j]
              newList.push(item)
            }
          } else {
            newList.push(list[i])
          }
        }
      }
      return newList
    },
    // 用来拆分地址
    chunkAddress(list) {
      var newList = []
      for (let i = 0; i < list.length; i++) {
        if (list[i].receiver_address) {
          if (list[i].receiver_address.split(',').length > 1) {
            var a = list[i].receiver_address.split(',')
            for (let j = 0; j < a.length; j++) {
              const item = this.deepClone(list[i])
              item.receiver_address = a[j]
              newList.push(item)
            }
          } else {
            newList.push(list[i])
          }
        }
      }
      return newList
    },
    deepClone(obj) {
      const objClone = Array.isArray(obj) ? [] : {}
      if (obj && typeof obj === 'object') {
        for (const key in obj) {
          if (obj[key] && typeof obj[key] === 'object') {
            objClone[key] = deepClone(obj[key])
          } else {
            objClone[key] = obj[key]
          }
        }
      }
      return objClone
    },
    // 默认勾选框全部选中的事件
    toggleAllSelection() {
      setTimeout(() => {
        this.$refs.shopData.toggleAllSelection()
        this.$refs.netNameData.toggleAllSelection()
        this.$refs.customMainData.toggleAllSelection()
        this.$refs.wangIdData.toggleAllSelection()
        this.$refs.shopLinkData.toggleAllSelection()
        this.$refs.phoneData.toggleAllSelection()
        this.$refs.receiveAddressData.toggleAllSelection()
      }, 50)
    },
    // 点击标签的关闭按钮
    bandClose(item) {
      this.brandTags.splice(this.brandTags.indexOf(item), 1)
    },
    goodsClose(item) {
      const tempArr = []
      this.goodsVal.forEach((pItem, pIndex) => {
        if (pItem.brand_name !== item.brand_name) {
          tempArr.push(pItem)
        }
      })
      this.goodsVal = tempArr
      this.goodsTags.splice(this.goodsTags.indexOf(item), 1)
    },
    // 选择品牌
    chooseBand(url, type) {
      // 显示展示选择品牌
      this.tableType = 1
      this.chooseType = type
      this.rowsArr = this.brandTags
      this.url = resolve => require([`./${url}.vue`], resolve)
      // 在这里清空是为了防止下次点击选择店铺的时候，舒服混淆
      setTimeout(() => {
        this.rowsArr = []
      }, 300)
    },
    // 选择商品
    chooseGoods(url, type) {
      // 显示展示选择品牌
      this.tableType = 2
      this.chooseType = type
      this.rowsArr = this.goodsVal
      this.url = resolve => require([`./${url}.vue`], resolve)
      // 在这里清空是为了防止下次点击选择店铺的时候，舒服混淆
      setTimeout(() => {
        this.rowsArr = []
      }, 300)
    },
    // 数组去重
    // 根据店铺名称去重
    unique(arr) {
      const res = new Map()
      return arr.filter(arr => !res.has(arr.seller_shop) && res.set(arr.seller_shop, 1))
    }

  }
}
</script>
<style scoped lang='scss'>
.title {
  font-size: 12px;
  font-weight: 700;
  color: red;
  margin-bottom: 15px;
}
.shop_table {
  width: 80%;
  // margin-left: 20px;
  margin-top: 8px;
}
.tag {
  // margin-left: 68px;
  margin-top: 12px;
  border: 1px solid #ccc;
  width: 637px;
  height: 177px;
  overflow: auto;
}
.indexImg {
  font-weight: 900;
  margin-right: 10px;
}
.indexImg:before {
  display: inline-block;
  margin-right: 4px;
  color: #f5222d;
  font-size: 14px;
  font-family: SimSun, sans-serif;
  line-height: 1;
  content: '*';
}
.content_btn {
  margin: 2px 2px;
}
.aaa {
  width: 290px;
  height: 200px;
  overflow: auto;
}
</style>
