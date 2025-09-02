<template>
  <div>
    <!-- sku详情组件 -->
    <el-form
      ref="ruleForm"
      :model="formData"
      :rules="rules"
      :disabled="operation_type === 'view' && type === '2'"
      label-width="120px"
    >
      <el-row v-if="hasPermission('spu_no')">
        <el-form-item
          :class="[
            redList.includes('spu_no') ? 'red' : '',
            operation_type !== 'view' &&
              Object.keys(changeObj).includes('spu_no')
              ? 'yellow'
              : '',
          ]"
          label="权限-SPU名称"
          prop="spu_no"
        >
          <div
            class="special-item"
            @mouseenter="mouseoverType('spu_no')"
            @mouseleave="mouseleaveType('spu_no')"
          >
            <div v-if="show_spu_no" class="tips">
              {{ changeObj["spu_no"] }}
            </div>
            <el-select
              v-model="formData.spu_no"
              v-trim
              :remote-method="remoteSpu"
              :disabled="isFieldDisabled('spu_no')"
              clearable
              placeholder="请输入SPU名称"
              remote
              filterable
              class="yellow-border special-item"
              @change="changeSpu($event)"
            >
              <el-option
                v-for="item in spuList"
                :key="item.spu_no"
                :label="item.spu_name"
                :value="item.spu_no"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-row>
      <el-row>
        <el-col :span="18">
          <el-row>
            <el-col v-if="hasPermission('sku_goods_type')" :span="8">
              <el-form-item
                :class="[
                  'is-required',
                  redList.includes('sku_goods_type') ? 'red' : '',
                  operation_type !== 'view' &&
                    Object.keys(changeObj).includes('sku_goods_type')
                    ? 'yellow'
                    : '',
                ]"
                label="货品类型"
                prop="sku_goods_type"
              >
                <div
                  class="width-max"
                  @mouseenter="mouseoverType('sku_goods_type')"
                  @mouseleave="mouseleaveType('sku_goods_type')"
                >
                  <div v-if="show_sku_goods_type" class="tips">
                    {{ changeObj["sku_goods_type"] }}
                  </div>
                  <el-select
                    v-model="formData.sku_goods_type"
                    v-trim
                    :disabled="isFieldDisabled('sku_goods_type')"
                    clearable
                    placeholder="请选择货品类型"
                    filterable
                    class="yellow-border"
                    @change="changeGoodsType"
                  >
                    <el-option
                      v-for="item in baseInfo.sku_goods_type"
                      :key="item.sku_goods_type"
                      :label="item.sku_goods_name"
                      :value="item.sku_goods_type"
                    />
                  </el-select>
                </div>
              </el-form-item>
            </el-col>
            <el-col v-if="hasPermission('brand_code')" :span="8">
              <el-form-item
                :class="[
                  !isJianCaiWuliao&&'is-required',
                  redList.includes('brand_code') ? 'red' : '',
                  operation_type !== 'view' &&
                    Object.keys(changeObj).includes('brand_code')
                    ? 'yellow'
                    : '',
                ]"
                label="货品品牌"
                prop="brand_code"
              >
                <div
                  class="width-max"
                  @mouseenter="mouseoverType('brand_code')"
                  @mouseleave="mouseleaveType('brand_code')"
                >
                  <div v-if="show_brand_code" class="tips">
                    {{ changeObj["brand_code"] }}
                  </div>
                  <el-select
                    v-model="formData.brand_code"
                    v-trim
                    :remote-method="remoteBrand"
                    :disabled="isFormNormal||formData.spu_no&&formData.spu_no.length>0&&formData.spu_no!=='无'||isFieldDisabled('brand_code')"
                    clearable
                    placeholder="请输入货品品牌"
                    remote
                    filterable
                    class="yellow-border"
                    @change="changeBrand"
                  >
                    <el-option
                      v-for="item in brandList"
                      :key="item.brand_code"
                      :label="item.brand_name"
                      :value="item.brand_code"
                    />
                  </el-select>
                </div>
              </el-form-item>
            </el-col>
            <el-col v-if="hasPermission('status')" :span="8">
              <el-form-item
                :class="[redList.includes('status') ? 'red' : '']"
                label="状态"
              >
                <div
                  class="width-max"
                  @mouseenter="mouseoverType('status')"
                  @mouseleave="mouseleaveType('status')"
                >
                  <div v-if="show_status" class="tips">
                    {{ changeObj["status"] }}
                  </div>
                  <el-input
                    v-model="objFormStatus[formData.status]"
                    v-trim
                    clearable
                    filterable
                    disabled
                  />
                </div>
              </el-form-item>
            </el-col>

            <el-col v-if="hasPermission('property_id')" :span="8">
              <el-form-item
                :class="[
                  'is-required',
                  redList.includes('property_id') ? 'red' : '',
                  operation_type !== 'view' &&
                    Object.keys(changeObj).includes('property_id')
                    ? 'yellow'
                    : '',
                ]"
                label="业务分类"
                prop="property_id"
              >
                <div
                  class="width-max"
                  @mouseenter="mouseoverType('property_id')"
                  @mouseleave="mouseleaveType('property_id')"
                >
                  <div v-if="show_property_id" class="tips">
                    {{ changeObj["property_id"] }}
                  </div>
                  <el-cascader
                    ref="bussinessCascader"
                    :key="key"
                    v-model="formData.businessClfList"
                    v-trim
                    :disabled="isFieldDisabled('property_id')"
                    :props="lazyProps"
                    separator="-"
                    clearable
                    collapse-tags
                    style="width: 100%;"
                    popper-class="el-cascader-class"
                    @change="changeNode"
                  />
                </div>
              </el-form-item>
            </el-col>
            <el-col v-if="hasPermission('financial_classification')" :span="8">
              <el-form-item
                :class="[
                  'is-required',
                  redList.includes('financial_property_id') ? 'red' : '',
                  operation_type !== 'view' &&
                    Object.keys(changeObj).includes('financial_property_id')
                    ? 'yellow'
                    : '',
                ]"
                label="财务分类"
                prop="financial_property_id"
              >
                <div
                  class="width-max"
                  @mouseenter="mouseoverType('financial_property_id')"
                  @mouseleave="mouseleaveType('financial_property_id')"
                >
                  <div v-if="show_financial_property_id" class="tips">
                    {{ changeObj["financial_property_id"] }}
                  </div>
                  <template v-if="+$route.query.type === 1">
                    <el-input
                      v-model="formData.financial_classification"
                      v-trim
                      class=""
                      placeholder=""
                      clearable
                      filterable
                      disabled
                    />
                  </template>
                  <template v-else>
                    <el-cascader
                      v-model="formData.financial_property_id"
                      :options="financialPropertyTree"
                      :props="defaultProps"
                      :disabled="isFieldDisabled('financial_property_id')"
                      separator="-"
                      clearable
                      collapse-tags
                      style="width: 100%"
                      popper-class="el-cascader-class"
                      placeholder="请选择"
                    />
                  </template>
                </div>
              </el-form-item>
            </el-col>
            <el-col v-if="hasPermission('purchase_property_id')" :span="8">
              <el-form-item
                :class="[
                  redList.includes('purchase_property_id') ? 'red' : '',
                  operation_type !== 'view' &&
                    Object.keys(changeObj).includes('purchase_property_id')
                    ? 'yellow'
                    : '',
                ]"
                label="采购分类"
                prop="purchase_property_id"
              >
                <div
                  class="width-max"
                  @mouseenter="mouseoverType('purchase_property_id')"
                  @mouseleave="mouseleaveType('purchase_property_id')"
                >
                  <div v-if="show_purchase_property_id" class="tips">
                    {{ changeObj["purchase_property_id"] }}
                  </div>
                  <el-cascader
                    ref="bussinessCascader"
                    :key="purchaseKey"
                    v-model="formData.purchaseList"
                    v-trim
                    :disabled="isFieldDisabled('purchase_property_id')"
                    :props="purchaseLazyProps"
                    separator="-"
                    clearable
                    collapse-tags
                    style="width: 100%;"
                    popper-class="el-cascader-class"
                    @change="purchaseChangeNode"
                  />
                </div>
              </el-form-item>
            </el-col>
            <el-col v-if="hasPermission('goods_stage')" :span="8">
              <el-form-item
                :class="[
                  'is-required',
                  redList.includes('goods_stage') ? 'red' : '',
                  operation_type !== 'view' &&
                    Object.keys(changeObj).includes('goods_stage')
                    ? 'yellow'
                    : '',
                ]"
                label="货品阶段"
                prop="goods_stage"
              >
                <div
                  class="width-max"
                  @mouseenter="mouseoverType('goods_stage')"
                  @mouseleave="mouseleaveType('goods_stage')"
                >
                  <div v-if="show_goods_stage" class="tips">
                    {{ changeObj["goods_stage"] }}
                  </div>
                  <el-select
                    v-model="formData.goods_stage"
                    v-trim
                    :disabled="isFieldDisabled('goods_stage') || formData.sku_goods_type>4"
                    clearable
                    placeholder="请选择"
                    filterable
                    class="yellow-border"
                    @change="changeStage"
                  >
                    <el-option
                      v-for="item in baseInfo.goods_stage"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                      :disabled="arrDisableStage.includes(item.value)&&+formData.status===40"
                    />
                  </el-select>
                </div>
              </el-form-item>
            </el-col>
            <el-col v-if="hasPermission('before_goods_no')" :span="8">
              <el-form-item
                :class="[
                  redList.includes('before_goods_no') ? 'red' : '',
                  operation_type !== 'view' &&
                    Object.keys(changeObj).includes('before_goods_no')
                    ? 'yellow'
                    : '',
                ]"
                label="上代SKU编号"
                prop="before_goods_no"
              >
                <div
                  class="width-max"
                  @mouseenter="mouseoverType('before_goods_no')"
                  @mouseleave="mouseleaveType('before_goods_no')"
                >
                  <div v-if="show_before_goods_no" class="tips">
                    {{ changeObj["before_goods_no"] }}
                  </div>
                  <el-select
                    v-model="formData.before_goods_no"
                    v-trim
                    :remote-method="remoteSku"
                    :disabled="isFieldDisabled('before_goods_no')"
                    clearable
                    placeholder="请输入"
                    remote
                    filterable
                    class="yellow-border"
                  >
                    <el-option
                      v-for="item in skuList"
                      :key="item.goods_no"
                      :label="item.goods_no"
                      :value="item.goods_no"
                    />
                  </el-select>
                </div>
              </el-form-item>
            </el-col>
            <el-col v-if="hasPermission('abc_class')" :span="8">
              <el-form-item
                :class="[
                  redList.includes('abc_class') ? 'red' : '',
                  operation_type !== 'view' &&
                    Object.keys(changeObj).includes('abc_class')
                    ? 'yellow'
                    : '',
                ]"
                label="货品等级"
                prop="abc_class"
              >
                <div
                  class="width-max"
                  @mouseenter="mouseoverType('abc_class')"
                  @mouseleave="mouseleaveType('abc_class')"
                >
                  <div v-if="show_abc_class" class="tips">
                    {{ changeObj["abc_class"] }}
                  </div>
                  <el-select
                    v-model="formData.abc_class"
                    v-trim
                    :disabled="isFieldDisabled('abc_class')"
                    clearable
                    placeholder="请选择"
                    filterable
                    class="yellow-border"
                  >
                    <el-option
                      v-for="item in baseInfo.abc_class"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </div>
              </el-form-item>
            </el-col>
            <el-col v-if="hasPermission('refer_no')" :span="8">
              <el-form-item
                :class="[
                  redList.includes('refer_no') ? 'red' : '',
                  operation_type !== 'view' &&
                    Object.keys(changeObj).includes('refer_no')
                    ? 'yellow'
                    : '',
                ]"
                label="参考编号"
                prop="refer_no"
              >
                <div
                  class="width-max"
                  @mouseenter="mouseoverType('refer_no')"
                  @mouseleave="mouseleaveType('refer_no')"
                >
                  <div v-if="show_refer_no" class="tips">
                    {{ changeObj["refer_no"] }}
                  </div>
                  <el-input
                    v-model="formData.refer_no"
                    v-trim
                    :disabled="isFieldDisabled('refer_no')"
                    placeholder="请输入参考编号"
                    clearable
                    filterable
                  />
                </div>
              </el-form-item>
            </el-col>
            <el-col v-if="hasPermission('data_source_name')" :span="8">
              <el-form-item label="数据来源">
                <el-input
                  v-model="formData.data_source_name"
                  v-trim
                  clearable
                  filterable
                  disabled
                />
              </el-form-item>
            </el-col>
            <el-col v-if="hasPermission('source_no')" :span="8">
              <el-form-item label="来源编号" prop="source_no">
                <el-input
                  v-model="formData.source_no"
                  clearable
                  filterable
                  disabled
                />
              </el-form-item>
            </el-col>
            <el-col v-if="hasPermission('wdt_spec_no')" :span="8">
              <el-form-item
                :class="[
                  formData.sku_goods_type === 7 ?'':'is-required',
                  redList.includes('wdt_spec_no') ? 'red' : '',
                  operation_type !== 'view' &&
                    Object.keys(changeObj).includes('wdt_spec_no')
                    ? 'yellow'
                    : '',
                ]"
                label="SKU编码"
                prop="wdt_spec_no"
              >
                <div
                  class="width-max"
                  @mouseenter="mouseoverType('wdt_spec_no')"
                  @mouseleave="mouseleaveType('wdt_spec_no')"
                >
                  <div v-if="show_wdt_spec_no" class="tips">
                    {{ changeObj["wdt_spec_no"] }}
                  </div>
                  <el-input
                    v-model="formData.wdt_spec_no"
                    v-trim
                    :disabled="isFieldDisabled('wdt_spec_no')|| isFormNormal||goodsNoDisabled || formData.sku_goods_type === 7"
                    placeholder="请输入SKU编码"
                    clearable
                    filterable
                  />
                </div>
              </el-form-item>
            </el-col>
            <el-col v-if="hasPermission('spec_name')" :span="16">
              <el-form-item
                :class="[
                  formData.sku_goods_type===0 && isJianCaiWuliao ?'is-required':'',
                  redList.includes('spec_name') ? 'red' : '',
                  operation_type !== 'view' &&
                    Object.keys(changeObj).includes('spec_name')
                    ? 'yellow'
                    : '',
                ]"
                prop="spec_name"
                label="规格名称"
              >
                <div
                  class="width-max "
                  @mouseenter="mouseoverType('spec_name')"
                  @mouseleave="mouseleaveType('spec_name')"
                >
                  <div v-if="show_spec_name" class="tips">
                    {{ changeObj["spec_name"] }}
                  </div>
                  <el-input
                    v-model="formData.spec_name"
                    v-trim
                    :disabled="isFieldDisabled('spec_name')"
                    maxlength="30"
                    placeholder="请输入规格名称"
                    clearable
                    filterable
                  />
                </div>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row v-if="hasPermission('goods_name')" class="sp-row">
            <el-form-item
              :class="[
                'is-required',
                redList.includes('goods_name') ? 'red' : '',
                operation_type !== 'view' &&
                  Object.keys(changeObj).includes('goods_name')
                  ? 'yellow'
                  : '',
              ]"
              label="货品名称"
              prop="goods_name"
            >
              <div
                class="special-item"
                @mouseenter="mouseoverType('goods_name')"
                @mouseleave="mouseleaveType('goods_name')"
              >
                <div v-if="show_goods_name" class="tips">
                  {{ changeObj["goods_name"] }}
                </div>
                <el-input
                  v-model="formData.goods_name"
                  v-trim
                  :disabled="isFieldDisabled('goods_name')"
                  placeholder="请输入货品名称"
                  clearable
                  @blur="blurGoodsName"
                  @focus="focusGoodsName"
                  @input="$forceUpdate()"
                />
              </div>
            </el-form-item>
          </el-row>
          <el-row class="sp-row">
            <el-col v-if="hasPermission('record_name')" :span="16">
              <el-form-item
                :class="[
                  redList.includes('record_name') ? 'red' : '',
                  operation_type !== 'view' &&
                    Object.keys(changeObj).includes('record_name')
                    ? 'yellow'
                    : ''
                ]"
                label="备案名称"
                prop="record_name"
              >
                <div
                  class="special-item"
                  @mouseenter="mouseoverType('record_name')"
                  @mouseleave="mouseleaveType('record_name')"
                >
                  <div v-if="show_record_name" class="tips">
                    {{ changeObj["record_name"] }}
                  </div>
                  <el-input
                    v-model="formData.record_name"
                    :disabled="isFieldDisabled('record_name')"
                    placeholder="请输入备案名称"
                    clearable
                    @input="$forceUpdate()"
                  />
                </div>
              </el-form-item>
            </el-col>
          </el-row>
        </el-col>
        <el-col v-if="hasPermission('file_url')" :span="6">
          <el-form-item
            :class="[
              redList.includes('series_no') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('series_no')
                ? 'yellow'
                : '',
            ]"
            label="产品系列"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('series_no')"
              @mouseleave="mouseleaveType('series_no')"
            >
              <div v-if="show_series_no" class="tips">
                {{ changeObj["series_no"] }}
              </div>
              <el-select
                v-model="formData.series_no"
                v-trim
                :remote-method="remoteSeries"
                :disabled="Object.keys(changeObj).includes('brand_code') || isFieldDisabled('series_no',false)"
                clearable
                placeholder="请输入产品系列"
                remote
                filterable
                class="yellow-border"
              >
                <el-option
                  v-for="item in seriesList"
                  :key="item.series_no"
                  :label="item.series_name"
                  :value="item.series_no"
                />
              </el-select>
            </div>
          </el-form-item>

          <div
            :class="[
              !isJianCaiWuliao&&'is-required',
              redList.includes('file_url') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('file_url')
                ? 'yellow'
                : '',
            ]"
            @mouseenter="mouseoverType('file_url')"
            @mouseleave="mouseleaveType('file_url')"
          >
            <div v-if="!isView&&show_file_url" class="tips tips_file_url">
              {{ changeObj["file_url"] }}
            </div>
            <UploadFile
              class="big-file"
              :version="2"
              :files="formData.Files"
              :accepted-files="'.jpg,.gif,.png'"
              :max-files="1"
              :is-allow="!(isView||isFieldDisabled('file_url'))"
              @changeFileList="changeImgFiles"
            />
          </div>
        </el-col>
      </el-row>
      <el-row class="sp-row">
        <el-col v-if="hasPermission('alias')" :span="12">
          <el-form-item
            :class="[
              redList.includes('alias') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('alias')
                ? 'yellow'
                : ''
            ]"
            label="货品别名"
            prop="alias"
          >
            <div
              class="special-item"
              @mouseenter="mouseoverType('alias')"
              @mouseleave="mouseleaveType('alias')"
            >
              <div v-if="show_alias" class="tips">
                {{ changeObj["alias"] }}
              </div>
              <el-input
                v-model="formData.alias"
                :disabled="isFieldDisabled('alias')"
                placeholder="请输入货品别名"
                clearable
                @input="$forceUpdate()"
              />
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('barcode')" :span="6">
          <el-form-item
            :class="[
              formData.sku_goods_type===0&& isJianCaiWuliao?'is-required':'',
              redList.includes('barcode') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('barcode')
                ? 'yellow'
                : '',
            ]"
            label="主条码"
            prop="barcode"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('barcode')"
              @mouseleave="mouseleaveType('barcode')"
            >
              <div v-if="show_barcode" class="tips">
                {{ changeObj["barcode"] }}
              </div>
              <el-input
                v-model="formData.barcode"
                v-trim
                :disabled="isFieldDisabled('barcode')"
                placeholder="请输入主条码"
                clearable
                filterable
              />
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            :class="[
              redList.includes('currency_code') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('currency_code')
                ? 'yellow'
                : '',
            ]"
            label="币种"
            prop="currency_code"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('currency_code')"
              @mouseleave="mouseleaveType('currency_code')"
            >
              <div v-if="show_currency_code" class="tips">
                {{ changeObj["currency_code"] }}
              </div>

              <el-select
                v-model="formData.currency_code"
                :disabled="isFieldDisabled('currency_code')"
                clearable
                placeholder="请选择"
                filterable
                class="yellow-border"
              >
                <el-option
                  v-for="item in baseInfo.currency"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </div>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col v-if="hasPermission('maple_unit_id')" :span="6">
          <el-form-item
            :class="[
              'is-required',
              redList.includes('maple_unit_id') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('maple_unit_id')
                ? 'yellow'
                : '',
            ]"
            label="显示单位"
            prop="maple_unit_id"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('maple_unit_id')"
              @mouseleave="mouseleaveType('maple_unit_id')"
            >
              <div v-if="show_maple_unit_id" class="tips">
                {{ changeObj["maple_unit_id"] }}
              </div>

              <el-select
                v-model="formData.maple_unit_id"
                :disabled="isFieldDisabled('maple_unit_id')"
                clearable
                placeholder="请选择"
                filterable
                class="yellow-border"
              >
                <el-option
                  v-for="item in baseInfo.measname"
                  :key="item.maple_unit_id"
                  :label="item.unit_name"
                  :value="item.maple_unit_id"
                />
              </el-select>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('recommended_retail_price')" :span="6">
          <el-form-item
            :class="[
              redList.includes('recommended_retail_price') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('recommended_retail_price')
                ? 'yellow'
                : '',
            ]"
            label="建议零售价"
          >
            <div
              class="width-max rateData2"
              @mouseenter="mouseoverType('recommended_retail_price')"
              @mouseleave="mouseleaveType('recommended_retail_price')"
            >
              <div v-if="show_recommended_retail_price" class="tips">
                {{ changeObj["recommended_retail_price"] }}
              </div>
              <el-input-number
                v-model="formData.recommended_retail_price"
                :disabled="isFieldDisabled('recommended_retail_price')"
                :controls="false"
                :min="0"
                :precision="4"
                class="w100 inputNum"
                placeholder="请输入建议零售价"
                clearable
                filterable
              />
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('product_attr')" :span="6">
          <el-form-item
            :class="[
              redList.includes('product_attr') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('product_attr')
                ? 'yellow'
                : '',
            ]"
            prop="product_attr"
            label="产品属性"
            :rules="[
              {
                required: !formData.sku_goods_type,
                message: '请选择产品属性',
                trigger: 'change',
              },
            ]"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('product_attr')"
              @mouseleave="mouseleaveType('product_attr')"
            >
              <div v-if="show_product_attr" class="tips">
                {{ changeObj["product_attr"] }}
              </div>

              <el-select
                v-model="formData.product_attr"
                :disabled="isFieldDisabled('product_attr')"
                clearable
                placeholder="请选择"
                filterable
                class="yellow-border"
              >
                <el-option
                  v-for="item in baseInfo.ProductAttr"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </div>
          </el-form-item>
        </el-col>
        <!-- <el-col v-if="hasPermission('gift_property')" :span="6">
          <el-form-item
            :class="[
              redList.includes('gift_property') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('gift_property')
                ? 'yellow'
                : '',
            ]"
            prop="gift_property"
            label="赠品属性"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('gift_property')"
              @mouseleave="mouseleaveType('gift_property')"
            >
              <div v-if="show_gift_property" class="tips">
                {{ changeObj["gift_property"] }}
              </div>
              <el-select
                v-model="formData.gift_property"
                :disabled="isFieldDisabled('gift_property')"
                clearable
                placeholder="请选择"
                filterable
                class="yellow-border"
              >
                <el-option
                  v-for="item in baseInfo.gift_property"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </div>
          </el-form-item>
        </el-col> -->
        <!--仅详情页显示基准单位-->
        <el-col v-if="operation_type === 'view' && hasPermission('std_unit_name')" :span="6">
          <el-form-item
            label="基准单位"
            prop="std_unit_name"
          >
            <el-input
              v-model="formData.std_unit_name"
              v-trim
              clearable
              filterable
              disabled
            />
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('net_content')" :span="6">
          <el-form-item
            :class="[
              redList.includes('net_content') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('net_content')
                ? 'yellow'
                : '',
            ]"
            label="净含量"
            prop="net_content"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('net_content')"
              @mouseleave="mouseleaveType('net_content')"
            >
              <div v-if="show_net_content" class="tips">
                {{ changeObj["net_content"] }}
              </div>
              <el-input
                v-model="formData.net_content"
                v-trim
                :disabled="isFieldDisabled('net_content')"
                placeholder="请输入净含量"
                clearable
                filterable
              />
            </div>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 附件 -->
      <el-row>
        <el-col v-if="hasPermission('Images')" :span="24">
          <el-form-item label="附件" prop="Images">
            <UploadFile
              :files="formData.Images"
              :max-files="5"
              :is-allow="operation_type !== 'view' && formData.status !== 40"
              :disabled="operation_type === 'view' || formData.status === 40"
              :version="2"
              :accepted-files="'.jpg,.gif,.png,.pdf,.xls,.doc,.docx,.xlsx,.csv'"
              @changeFileList="filesChangeFile"
            />

          </el-form-item>
        </el-col>
      </el-row>
      <el-divider content-position="left">采购&库存</el-divider>
      <el-row>
        <el-col v-if="hasPermission('brand_group_name')" :span="6">
          <el-form-item
            :class="[
              !isJianCaiWuliao&&'is-required',
              redList.includes('brand_group_name') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('brand_group_name')
                ? 'yellow'
                : '',
            ]"
            label="采购组"
            prop="brand_group_name"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('brand_group_name')"
              @mouseleave="mouseleaveType('brand_group_name')"
            >
              <div v-if="show_brand_group_name" class="tips">
                {{ changeObj["brand_group_name"] }}
              </div>
              <el-select
                v-model="formData.brand_group_name"
                v-trim
                :disabled="isFieldDisabled('brand_group_name')"
                clearable
                placeholder="请输入采购组"
                filterable
                class="yellow-border"
              >
                <el-option
                  v-for="item in baseInfo.purchase_team_group_qhyl"
                  :key="item.value"
                  :label="item.name"
                  :value="item.name"
                />
              </el-select>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('purchase_way')" :span="6">
          <el-form-item
            :class="[
              'is-required',
              redList.includes('purchase_way') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('purchase_way')
                ? 'yellow'
                : '',
            ]"
            label="采购类型"
            prop="purchase_way"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('purchase_way')"
              @mouseleave="mouseleaveType('purchase_way')"
            >
              <div v-if="show_purchase_way" class="tips">
                {{ changeObj["purchase_way"] }}
              </div>
              <el-select
                v-model="formData.purchase_way"
                v-trim
                :disabled="isFieldDisabled('purchase_way')|| formData.sku_goods_type>4"
                clearable
                placeholder="请选择"
                filterable
                class="yellow-border"
              >
                <el-option
                  v-for="item in baseInfo.GoodsPurchaseWay"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('is_trace_bind')" :span="6">
          <el-form-item
            :class="[
              !isJianCaiWuliao&&'is-required',
              redList.includes('is_trace_bind') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('is_trace_bind')
                ? 'yellow'
                : '',
            ]"
            label="是否绑定溯源"
            prop="is_trace_bind"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('is_trace_bind')"
              @mouseleave="mouseleaveType('is_trace_bind')"
            >
              <div v-if="show_is_trace_bind" class="tips">
                {{ changeObj["is_trace_bind"] }}
              </div>
              <el-select
                v-model.number="formData.is_trace_bind"
                v-trim
                :disabled="isFieldDisabled('is_trace_bind') ||!checkPermission(GoodsTraceBindRole)"
                clearable
                placeholder="请选择"
                filterable
                class="yellow-border"
              >
                <el-option
                  v-for="item in baseInfo.GoodsIsTraceBind"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </div>
          </el-form-item>
          <el-form-item
            v-if="formData.is_trace_bind == 1"
            :disabled="isFieldDisabled('is_trace_bind') ||!checkPermission(GoodsTraceBindRole)"
            label=""
          >
            <el-checkbox
              v-model="formData.is_online"
              :true-label="1"
              :false-label="0"
              label="线上"
            />
            <el-checkbox
              v-model="formData.is_offline"
              :true-label="1"
              :false-label="0"
              label="线下"
            />
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('cfda_id')" :span="6">
          <el-form-item
            :class="[
              redList.includes('cfda_id') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('cfda_id')
                ? 'yellow'
                : '',
            ]"

            label="cfda"
          >
            <div
              class=" cfda width-max"
              @mouseenter="mouseoverType('cfda_id')"
              @mouseleave="mouseleaveType('cfda_id')"
            >
              <div v-if="show_cfda_id" class="tips">
                {{ changeObj["cfda_id"] }}
              </div>
              <el-select
                v-model="formData.cfda_id"
                v-trim
                :disabled="CfdaDisabled || isFieldDisabled('cfda_id',false)"
                filterable
                placeholder="cfda"
                style="width: 94%"
              >
                <el-option
                  v-for="item in CfdaDropList"
                  :key="item.id"
                  :label="item.approval_no"
                  :value="item.id"
                />
              </el-select>
              <el-button
                :disabled="CfdaDisabled|| isFieldDisabled('cfda_id',false)"
                icon="el-icon-plus"
                class="cfda-button"
                @click="handleOpen()"
              />
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('voucher_records')" :span="6">
          <el-form-item
            :class="[
              redList.includes('voucher_records') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('voucher_records')
                ? 'yellow'
                : '',
            ]"
            label="注册/备案凭证号"
            prop="voucher_records"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('voucher_records')"
              @mouseleave="mouseleaveType('voucher_records')"
            >
              <div v-if="show_voucher_records" class="tips">
                {{ changeObj["voucher_records"] }}
              </div>
              <el-input
                v-model="formData.voucher_records"
                v-trim
                :disabled="isFieldDisabled('voucher_records')"
                placeholder="请输入注册/备案凭证号"
                clearable
                filterable
              />
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('product_license_no')" :span="6">
          <el-form-item
            :class="[
              redList.includes('product_license_no') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('product_license_no')
                ? 'yellow'
                : '',
            ]"
            label="生产许可证"
            prop="product_license_no"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('product_license_no')"
              @mouseleave="mouseleaveType('product_license_no')"
            >
              <div v-if="show_product_license_no" class="tips">
                {{ changeObj["product_license_no"] }}
              </div>
              <el-input
                v-model="formData.product_license_no"
                v-trim
                :disabled="isFieldDisabled('product_license_no')"
                placeholder="请输入生产许可证"
                clearable
                filterable
              />
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('quantity')" :span="6">
          <el-form-item
            :class="[
              redList.includes('quantity') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('quantity')
                ? 'yellow'
                : '',
            ]"
            :rules="[{ required: notOEM && !isFieldDisabled('quantity'), message: '请填写箱规', trigger: ['blur','change'] },]"
            label="箱规"
            prop="quantity"
          >
            <div
              class="quantity"
              @mouseenter="mouseoverType('quantity')"
              @mouseleave="mouseleaveType('quantity')"
            >
              <div v-if="show_quantity" class="tips">
                {{ changeObj["quantity"] }}
              </div>
              <el-input
                v-model="formData.quantity"
                v-trim
                :disabled="isFieldDisabled('quantity')"
                placeholder="请输入内容"
                oninput="value=value.replace(/^0|[^0-9]/g,'')"
                class="input-with-select quantity-input"
              >
                <el-select
                  slot="append"
                  v-model="formData.maple_unit_id"
                  disabled
                  placeholder=""
                  class="quantity_unit"
                >
                  <el-option
                    v-for="item in baseInfo.measname"
                    :key="item.maple_unit_id"
                    :label="item.unit_name"
                    :value="item.maple_unit_id"
                  />
                </el-select>
              </el-input>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('tray_size')" :span="6">
          <el-form-item
            :class="[
              redList.includes('tray_size') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('tray_size')
                ? 'yellow'
                : '',
            ]"
            label="托规"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('tray_size')"
              @mouseleave="mouseleaveType('tray_size')"
            >
              <div v-if="show_tray_size" class="tips">
                {{ changeObj["tray_size"] }}
              </div>
              <el-input
                v-model="formData.tray_size"
                v-trim
                :disabled="isFieldDisabled('tray_size')"
                oninput="value=value.replace(/^0|[^0-9]/g,'')"
                placeholder="请输入托规"
                clearable
                filterable
              >
                <template slot="append">箱</template>
              </el-input>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('is_batch_manage')" :span="6">
          <el-form-item
            :class="[
              redList.includes('is_batch_manage') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('is_batch_manage')
                ? 'yellow'
                : '',
            ]"
            label="是否批次管理"
            prop="is_batch_manage"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('is_batch_manage')"
              @mouseleave="mouseleaveType('is_batch_manage')"
            >
              <div v-if="show_is_batch_manage" class="tips">
                {{ changeObj["is_batch_manage"] }}
              </div>
              <!-- {{ formData.is_batch_manage }} -->
              <el-select
                v-model="formData.is_batch_manage"
                v-trim
                :disabled="isFieldDisabled('is_batch_manage')"
                clearable
                placeholder="请选择"
                filterable
                class="yellow-border"
              >
                <el-option
                  v-for="item in baseInfo.is_batch_manage"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('is_validity_manage')" :span="6">
          <el-form-item
            :class="[
              redList.includes('is_validity_manage') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('is_validity_manage')
                ? 'yellow'
                : '',
            ]"
            label="是否保质期管理"
            prop="is_validity_manage"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('is_validity_manage')"
              @mouseleave="mouseleaveType('is_validity_manage')"
            >
              <div v-if="show_is_validity_manage" class="tips">
                {{ changeObj["is_validity_manage"] }}
              </div>
              <el-select
                v-model="formData.is_validity_manage"
                :disabled="isFieldDisabled('is_validity_manage')"
                clearable
                placeholder="请选择"
                filterable
                class="yellow-border"
              >
                <el-option
                  v-for="item in baseInfo.is_validity_manage"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('shelf_life')" :span="6">
          <el-form-item
            :class="[
              redList.includes('shelf_life') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('shelf_life')
                ? 'yellow'
                : '',
            ]"
            label="保质期"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('shelf_life')"
              @mouseleave="mouseleaveType('shelf_life')"
            >
              <div v-if="show_shelf_life" class="tips">
                {{ changeObj["shelf_life"] }}
              </div>
              <el-input
                v-model="formData.shelf_life"
                v-trim
                :disabled="isFieldDisabled('shelf_life')"
                clearable
                placeholder="请输入效期"
                oninput="value=value.replace(/^0|[^0-9]/g,'')"
                class="input-with-select quantity-input"
              >
                <el-select
                  slot="append"
                  v-model="formData.validity_unit"
                  placeholder=""
                  class="quantity_unit"
                >
                  <el-option
                    v-for="item in baseInfo.ValidityUnit"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-input>
              <span v-if="formData.validity_unit === 20 && parseInt(formData.shelf_life)>-1" class="el-form-item__error black">保质期：{{ validityDays }}天</span>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('net_weight')" :span="6">
          <el-form-item
            :class="[
              redList.includes('net_weight') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('net_weight')
                ? 'yellow'
                : '',
            ]"
            label="净重"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('net_weight')"
              @mouseleave="mouseleaveType('net_weight')"
            >
              <div v-if="show_net_weight" class="tips">
                {{ changeObj["net_weight"] }}
              </div>
              <el-input
                v-model="formData.net_weight"
                :disabled="isFieldDisabled('net_weight')"
                clearable
                placeholder="请输入净重"
                filterable
                oninput="value=value.replace(/[^0-9.]/g,'')"
                class="yellow-border"
                @blur="blurInput('net_weight')"
              >
                <template slot="append">kg</template>
              </el-input>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('weight')" :span="6">
          <el-form-item
            :class="[
              redList.includes('weight') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('weight')
                ? 'yellow'
                : '',
            ]"
            :rules="[{ required: notOEM && !isFieldDisabled('weight'), message: '请填写重量', trigger: ['blur','change'] },]"
            label="重量"
            prop="weight"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('weight')"
              @mouseleave="mouseleaveType('weight')"
            >
              <div v-if="show_weight" class="tips">
                {{ changeObj["weight"] }}
              </div>
              <el-input
                v-model="formData.weight"
                :disabled="isFieldDisabled('weight')"
                clearable
                placeholder="请输入重量"
                filterable
                class="yellow-border"
                oninput="value=value.replace(/[^0-9.]/g,'')"
                @blur="blurInput('weight')"
              >
                <template slot="append">kg</template>
              </el-input>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('length')" :span="6">
          <el-form-item
            :class="[
              redList.includes('length') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('length')
                ? 'yellow'
                : '',
            ]"
            label="长"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('length')"
              @mouseleave="mouseleaveType('length')"
            >
              <div v-if="show_length" class="tips">
                {{ changeObj["length"] }}
              </div>
              <el-input
                v-model="formData.length"
                :disabled="isFieldDisabled('length')"
                clearable
                placeholder="长"
                filterable
                class="yellow-border"
                oninput="value=value.replace(/[^0-9.]/g,'')"
                @blur="blurInput('length')"
              >
                <template slot="append">cm</template>
              </el-input>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('width')" :span="6">
          <el-form-item
            :class="[
              redList.includes('width') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('width')
                ? 'yellow'
                : '',
            ]"
            label="宽"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('width')"
              @mouseleave="mouseleaveType('width')"
            >
              <div v-if="show_width" class="tips">
                {{ changeObj["width"] }}
              </div>
              <el-input
                v-model="formData.width"
                :disabled="isFieldDisabled('width')"
                clearable
                placeholder="宽"
                filterable
                oninput="value=value.replace(/[^0-9.]/g,'')"
                class="yellow-border width-input"
                @blur="blurInput('width')"
              >
                <template slot="append">
                  <div class="quantity_unitCM">cm</div>
                </template>
              </el-input>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('height')" :span="6">
          <el-form-item
            :class="[
              redList.includes('height') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('height')
                ? 'yellow'
                : '',
            ]"
            label="高"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('height')"
              @mouseleave="mouseleaveType('height')"
            >
              <div v-if="show_height" class="tips">
                {{ changeObj["height"] }}
              </div>
              <el-input
                v-model="formData.height"
                :disabled="isFieldDisabled('height')"
                oninput="value=value.replace(/[^0-9.]/g,'')"
                clearable
                placeholder="高"
                filterable
                class="yellow-border"
                @blur="blurInput('height')"
              >
                <template slot="append">cm</template>
              </el-input>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('producer_no')" :span="6">
          <el-form-item
            :class="[
              redList.includes('producer_no') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('producer_no')
                ? 'yellow'
                : '',
            ]"
            label="生产商"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('producer_no')"
              @mouseleave="mouseleaveType('producer_no')"
            >
              <div v-if="show_producer_no" class="tips">
                {{ changeObj["producer_no"] }}
              </div>
              <el-select
                v-model="formData.producer_no"
                :remote-method="remoteProducerNo"
                :disabled="isFieldDisabled('producer_no')"
                clearable
                placeholder="请输入生产商"
                remote
                filterable
                class="yellow-border"
              >
                <el-option
                  v-for="item in ProducerList"
                  :key="item.provider_no"
                  :label="item.provider_name"
                  :value="item.provider_no"
                />
              </el-select>
            </div>
          </el-form-item>

        </el-col>
        <el-col v-if="hasPermission('box_gauge_l')" :span="6">
          <el-form-item
            :class="[
              redList.includes('box_gauge_l') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('box_gauge_l')
                ? 'yellow'
                : '',
            ]"
            label="外箱长"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('box_gauge_l')"
              @mouseleave="mouseleaveType('box_gauge_l')"
            >
              <div v-if="show_box_gauge_l" class="tips">
                {{ changeObj["box_gauge_l"] }}
              </div>
              <el-input
                v-model="formData.box_gauge_l"
                :disabled="isFieldDisabled('box_gauge_l')"
                clearable
                placeholder="外箱长"
                filterable
                class="yellow-border"
                oninput="value=value.replace(/[^0-9.]/g,'')"
                @blur="blurInput('box_gauge_l')"
              >
                <template slot="append">mm</template>
              </el-input>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('box_gauge_w')" :span="6">
          <el-form-item
            :class="[
              redList.includes('box_gauge_w') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('box_gauge_w')
                ? 'yellow'
                : '',
            ]"
            label="外箱宽"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('box_gauge_w')"
              @mouseleave="mouseleaveType('box_gauge_w')"
            >
              <div v-if="show_box_gauge_w" class="tips">
                {{ changeObj["box_gauge_w"] }}
              </div>
              <el-input
                v-model="formData.box_gauge_w"
                :disabled="isFieldDisabled('box_gauge_w')"
                clearable
                placeholder="外箱宽"
                filterable
                class="yellow-border width-input"
                oninput="value=value.replace(/[^0-9.]/g,'')"
                @blur="blurInput('box_gauge_w')"
              >
                <template slot="append">
                  <div class="quantity_unitCM">mm</div>
                </template>
              </el-input>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('box_gauge_h')" :span="6">
          <el-form-item
            :class="[
              redList.includes('box_gauge_h') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('box_gauge_h')
                ? 'yellow'
                : '',
            ]"
            label="外箱高"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('box_gauge_h')"
              @mouseleave="mouseleaveType('box_gauge_h')"
            >
              <div v-if="show_box_gauge_h" class="tips">
                {{ changeObj["box_gauge_h"] }}
              </div>
              <el-input
                v-model="formData.box_gauge_h"
                :disabled="isFieldDisabled('box_gauge_h')"
                clearable
                placeholder="外箱高"
                filterable
                class="yellow-border"
                oninput="value=value.replace(/[^0-9.]/g,'')"
                @blur="blurInput('box_gauge_h')"
              >
                <template slot="append">mm</template>
              </el-input>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('receipt_remark')" :span="12">
          <el-form-item
            :class="[
              redList.includes('receipt_remark') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('receipt_remark')
                ? 'yellow'
                : '',
            ]"
            label="收货单备注"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('receipt_remark')"
              @mouseleave="mouseleaveType('receipt_remark')"
            >
              <div v-if="show_receipt_remark" class="tips">
                {{ changeObj["receipt_remark"] }}
              </div>
              <el-input
                v-model="formData.receipt_remark"
                :disabled="isFieldDisabled('receipt_remark')"
                clearable
                placeholder="请输入收货单备注"
                filterable
                class="yellow-border"
              />
            </div>
          </el-form-item>
        </el-col>
        <!-- <el-col v-if="hasPermission('master_sample_label')" :span="6">
          <el-form-item
            :class="[
              redList.includes('master_sample_label') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('master_sample_label')
                ? 'yellow'
                : '',
            ]"
            label="主样品标签"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('master_sample_label')"
              @mouseleave="mouseleaveType('master_sample_label')"
            >
              <div v-if="show_master_sample_label" class="tips">
                {{ changeObj["master_sample_label"] }}
              </div>
              <el-select
                v-model="formData.master_sample_label"
                v-trim
                :disabled="isFieldDisabled('master_sample_label')"
                clearable
                placeholder="请选择主样品标签"
                filterable
                class="yellow-border"
              >
                <el-option
                  v-for="item in baseInfo.MasterSampleLabel"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </div>
          </el-form-item>
        </el-col> -->
        <el-col v-if="hasPermission('warning_shelf_life')" :span="6">
          <el-form-item
            :class="[
              redList.includes('warning_shelf_life') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('warning_shelf_life')
                ? 'yellow'
                : '',
            ]"
            label="预警保质期"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('warning_shelf_life')"
              @mouseleave="mouseleaveType('warning_shelf_life')"
            >
              <div v-if="show_warning_shelf_life" class="tips">
                {{ changeObj["warning_shelf_life"] }}
              </div>
              <el-input
                v-model="formData.warning_shelf_life"
                v-trim
                :disabled="isFieldDisabled('warning_shelf_life')"
                clearable
                placeholder="请输入"
                oninput="value=value.replace(/^0|[^0-9]/g,'')"
                class="input-with-select quantity-input"
              >
                <el-select
                  slot="append"
                  v-model="formData.warning_validity_unit"
                  placeholder=""
                  class="quantity_unit"
                >
                  <el-option
                    v-for="item in baseInfo.ValidityUnit"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-input>
              <span v-if="formData.warning_validity_unit === 20 && parseInt(formData.warning_shelf_life)>-1" class="el-form-item__error black">保质期：{{ warningValidityDays }}天</span>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('transfer_remark')" :span="12">
          <el-form-item
            :class="[
              redList.includes('transfer_remark') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('transfer_remark')
                ? 'yellow'
                : '',
            ]"
            label="调拨单备注"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('transfer_remark')"
              @mouseleave="mouseleaveType('transfer_remark')"
            >
              <div v-if="show_transfer_remark" class="tips">
                {{ changeObj["transfer_remark"] }}
              </div>
              <el-input
                v-model="formData.transfer_remark"
                :disabled="isFieldDisabled('transfer_remark')"
                clearable
                placeholder="请输入调拨单备注"
                filterable
                class="yellow-border"
              />
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('stockout_remark')" :span="6">
          <el-form-item
            :class="[
              redList.includes('stockout_remark') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('stockout_remark')
                ? 'yellow'
                : '',
            ]"
            label="出库单备注"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('stockout_remark')"
              @mouseleave="mouseleaveType('stockout_remark')"
            >
              <div v-if="show_stockout_remark" class="tips">
                {{ changeObj["stockout_remark"] }}
              </div>
              <el-input
                v-model="formData.stockout_remark"
                :disabled="isFieldDisabled('stockout_remark')"
                clearable
                placeholder="请输入出库单备注"
                filterable
                class="yellow-border"
              />
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('is_security_code')" :span="6">
          <el-form-item
            :class="[
              redList.includes('is_security_code') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('is_security_code')
                ? 'yellow'
                : '',
            ]"
            label="是否有防伪码"
            prop="is_security_code"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('is_security_code')"
              @mouseleave="mouseleaveType('is_security_code')"
            >
              <div v-if="show_is_security_code" class="tips">
                {{ changeObj["is_security_code"] }}
              </div>
              <el-select
                v-model="formData.is_security_code"
                :disabled="isFieldDisabled('is_security_code')"
                clearable
                placeholder="请选择"
                filterable
                class="yellow-border"
              >
                <el-option
                  v-for="item in baseInfo.common_bool"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </div>
          </el-form-item>
        </el-col>
        <el-col v-if="hasPermission('marketing_tag')" :span="6">
          <el-form-item
            :class="[
              redList.includes('marketing_tag') ? 'red' : '',
              operation_type !== 'view' &&
                Object.keys(changeObj).includes('marketing_tag')
                ? 'yellow'
                : '',
            ]"
            label="营销标签"
          >
            <div
              class="width-max"
              @mouseenter="mouseoverType('marketing_tag')"
              @mouseleave="mouseleaveType('marketing_tag')"
            >
              <div v-if="show_marketing_tag" class="tips">
                {{ changeObj["marketing_tag"] }}
              </div>
              <el-select
                v-model="formData.marketing_tag"
                v-trim
                :disabled="isFieldDisabled('marketing_tag')"
                clearable
                placeholder="请选择营销标签"
                filterable
                class="yellow-border"
              >
                <el-option
                  v-for="item in baseInfo.MarketingTag"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </div>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <!-- 上传cfda -->
    <el-dialog
      :visible.sync="dialogUploadVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="新增cfda"
      width="500px"
    >
      <el-form
        ref="importForm"
        :model="importForm"
        :rules="importRules"
        label-position="right"
        label-width="120px"
      >
        <el-form-item label="批准文号" prop="approval_no">
          <el-input
            v-model="importForm.approval_no"
            v-trim
            placeholder="批准文号"
            @blur="approvalNoBlur()"
          />
          <span
            v-if="showTips"
            class="tips_color"
          >此批文已经存在，无法新增批文！</span>
        </el-form-item>

        <el-form-item label="批准日期" prop="approval_date">
          <el-date-picker
            v-model="importForm.approval_date"
            v-trim
            type="date"
            placeholder="批准日期"
            value-format="yyyy-MM-dd"
            style="width: 100%"
            @change="dateChange()"
          />
        </el-form-item>
        <el-row>
          <el-col :span="16">
            <el-form-item
              :rules="
                checked == false
                  ? importRules.approval_expired_date
                  : [{ required: false }]
              "
              label="批件有效期"
              prop="approval_expired_date"
            >
              <el-date-picker
                ref="approval_expired_date"
                v-model="importForm.approval_expired_date"
                v-trim
                :disabled="checked"
                :picker-options="pickerOptions"
                type="date"
                placeholder="批件有效期"
                value-format="yyyy-MM-dd"
                style="width: 130%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label-width="60px">
              <el-checkbox
                v-model="checked"
                @change="handleCheckSelect()"
              >批文无限期</el-checkbox>
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="批文" prop="file_path">
          <UploadFileV1
            id="logo"
            :files="importForm.file_path"
            :accepted-files="'.jpg,.gif,.png,.pdf'"
            :max-files="1"
            class-name1="ERP"
            class-name2="CFDA"
            @changeFile="changeFile"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button
          :loading="loading"
          :disabled="showTips"
          type="primary"
          @click="submitCfdaFile()"
        >确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import checkPermission from '@/utils/permission' // 权限判断函数
import { GetBrandList, GetBaseData, GetBaseDataInt } from '@/api/common'
import {
  GetSecond,
  GetChangeApplyCurrentFiled,
  GetChangeApplyEditFiled,
  GetCfdaList,
  GetSeries,
  GetSpu,
  GetSkuNo,
  CheckCfda, // 校验cfda 批准文号
  AddCfdaByProduct, // 新增cfda数据源
  ProviderGetList, // 生产商下拉数据源
  GetUnitList, // 获取显示单位的下拉数据源
  GetCategoryTypeList, // 获取货品类型的下拉数据源
  GetFinancialPropertyTree,
  GetFinancialPropertyByPropertyId,
  GetFieldPermissions

} from '@/api/product'
import UploadFile from '@/components/UploadFile'
import UploadFileV1 from '@/components/UploadFileV1'
import goodsFileMixin from '@/utils/mixins/goodsFileMixin'
import purchaseTypeMixin from '@/utils/mixins/purchaseTypeMixin'
import { deepClone } from '@/utils/index'

export default {
  name: 'CmtSkuDetail',
  components: { UploadFile, UploadFileV1 },
  mixins: [goodsFileMixin, purchaseTypeMixin],
  props: {
    type: {
      type: [String, Number],
      default: ''
    },
    /* eslint-disable */
    operation_type: {
      type: [String],
      default: ''
    },
    origin: {
      type: Boolean,
      default: false
    },
    applyId: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    const self = this
    return {
      key: 0,
      goodsName: '',
      arrDisableGoodsStage: ['1', '2', '3'], // 禁用sku编码对应货品阶段
      GoodsTraceBindRole: [], // 商品溯源有绑定权限
      isCopyDoc: false,
      GoodsIsTraceBind: [],
      CfdaDropList: [],
      spuList: [], // spu下拉数据源
      skuList: [], // 上代sku下拉数据源
      seriesNoList: [], // 系列下拉数据源
      CfdaDisabled: false,
      isImgDisable: false,
      brandList: [],
      initBrandList: [],
      seriesList: [],
      ProducerList: [],
      submitLoading: false,
      submitReviewLoading: false,
      loading: false, // cfda添加loading
      checked: false,
      pickerOptions: {},
      dialogFormVisible: false,
      dialogUploadVisible: false,
      showTips: false,
      redList: [], // 红色标识
      changeObj: {},
      changeObjRed: {},
      changeObjYellow: {},
      objFormStatus: {
        10: '禁用',
        20: '草稿',
        30: '审批中',
        40: '正常'
      },
      arrDisableStage: ['1', '2', '3'],
      formData: {
        data_source_name: 'OAK',
        source_no: '',
        status_name: '',
        status: 20,
        brand_name: '',
        brand_code: '',
        data_source: 0,
        businessClfList: [],
        purchaseList: [],
        property_id: '',
        file_url: '',
        financial_classification: null, // 财务分类
        financial_property_id: null, // 财务属性
        alias: '',
        goods_name: '',
        is_trace_bind: 2,
        cfda_id: null,
        product_attr: null,
        sku_goods_type: null,
        purchase_way: null,
        is_batch_manage: null,
        is_validity_manage: null,
        spec_name: '',
        validity_days: null,
        shelf_life: null,
        validity_unit: 20,
        length: '',
        warning_validity_unit: 10
      },
      fieldPermissionsData: {},
      fieldPermissionList: [],
      arrTransferInt: ['is_trace_bind', 'cfda_id', 'product_attr', 'purchase_way', 'sku_goods_type',
        'is_batch_manage', 'is_validity_manage', 'is_online', 'is_offline', 'validity_unit', 'warning_validity_unit', 'master_sample_label', 'is_security_code', 'maple_unit_id'], // 后端变更内容只能返回string类型，只能前端转int
      importForm: {
        approval_no: '',
        approval_date: '',
        approval_expired_date: '',
        file_path: ''
      }, // cdfa导入表单
      show_spu_no: false, // 提示语是否显示  eg:show+字段
      show_goods_stage: false,
      show_status: false,
      show_refer_no: false,
      show_brand_code: false,
      show_before_goods_no: false,
      show_abc_class: false,
      show_series_no: false,
      show_file_url: false,
      show_brand_group_name: false,
      show_net_content: false,
      show_wdt_spec_no: false,
      show_barcode: false,
      show_cfda_id: false,
      show_purchase_way: false,
      show_goods_name: false,
      show_alias: false,
      show_is_trace_bind: false,
      show_producer_no: false,
      show_receipt_remark: false,
      show_stockout_remark: false,
      show_product_license_no: false,
      show_tray_size: false,
      show_is_batch_manage: false,
      show_is_validity_manage: false,
      show_width: false,
      show_length: false,
      show_box_gauge_l: false,
      show_box_gauge_w: false,
      show_box_gauge_h: false,
      show_height: false,
      show_net_weight: false,
      show_shelf_life: false,
      show_quantity: false,
      show_voucher_records: false,
      show_transfer_remark: false,
      show_weight: false,
      show_sku_goods_type: false,
      show_master_sample_label: false,
      show_marketing_tag: false, // 营销标签是否展示tips
      show_maple_unit_id: false,
      show_property_id: false,
      show_financial_property_id: false,
      show_spec_name: false,
      show_retail_price: false,
      show_product_attr: false,
      show_recommended_retail_price: false,
      show_is_security_code: false,
      show_gift_property: false,
      show_warning_shelf_life: false,
      show_record_name: false,
      show_purchase_property_id: false,
      show_currency_code: false,
      lazyProps: {
        lazy: true,
        lazyLoad(node, resolve) {
          if (!self.firstNode || !self.firstResolve) {
            if (node.level === 0) {
              self.firstNode = node
              self.firstResolve = resolve
              self.generateData(node, resolve)
            }
            return
          }
          self.generateData(node, resolve)
        }
      },
      importRules: {
        approval_expired_date: [
          {
            required: true,
            message: '请输入批件有效期',
            trigger: 'blur'
          }
        ],
        approval_date: [
          {
            required: true,
            message: '请输入批准日期',
            trigger: 'blur'
          }
        ],
        approval_no: [
          {
            required: true,
            message: '请输入批文',
            trigger: 'blur'
          }
        ]
      },
      baseInfo: {},
      rules: {},
      positiveNumber: null,
      before_goods_stage: '',
      isJianCaiCategory: false,
      indirectProcurementBusinessCategoryList: [], // 间接采购业务分类列表
      financialPropertyTree: [], // 财务属性树
      defaultProps: {
        value: 'id',
        label: 'propertyValue',
        children: 'children'
      },
      generateList: []
    }
  },
  computed: {
    isView() {
      return this.operation_type === 'view'
    },

    // 单据状态为正常
    isFormNormal() {
      const { status } = this.formData
      return status === 40
    },

    // 货品阶段为计划中、开发中、已报价
    isGoodsTypeInit() {
      return this.arrDisableGoodsStage.includes(this.formData.goods_stage)
    },

    goodsNoDisabled() {
      // 新增当草稿状态下 可以编辑
      if (this.formData.id === 0 || !this.before_goods_stage || +this.formData.status === 20) {
        return false
      }
      // 如果之前货品阶段为三个阶段之内，更改后需放开
      return !(this.arrDisableGoodsStage.includes(this.before_goods_stage) && !this.arrDisableGoodsStage.includes(this.formData.goods_stage))
    },

    validityDays() {
      let count = 0
      if (this.formData.validity_unit === 20 && this.formData.shelf_life) {
        if (this.formData.shelf_life < 12) {
          count = this.formData.shelf_life * 30
        } else {
          const sh = parseInt(this.formData.shelf_life / 12)
          const rest = this.formData.shelf_life % 12
          count = 365 * sh + rest * 30
        }
      }
      return count
    },

    warningValidityDays() {
      let count = 0
      if (this.formData.warning_validity_unit === 20 && this.formData.warning_shelf_life) {
        if (this.formData.warning_shelf_life < 12) {
          count = this.formData.warning_shelf_life * 30
        } else {
          const sh = parseInt(this.formData.warning_shelf_life / 12)
          const rest = this.formData.warning_shelf_life % 12
          count = 365 * sh + rest * 30
        }
      }
      return count
    },

    // 判断是否间采物料
    isJianCaiWuliao() {
      const { sku_goods_type } = this.formData
      return sku_goods_type > 4
    },

    notOEM() {
      const { sku_goods_type, purchase_way } = this.formData
      return sku_goods_type === 0 && purchase_way !== 1
    }
  },
  watch: {
    operation_type: {
      handler: function(newVal, oldVal) {
        if (newVal === 'view' && this.type === '2') {
          this.changeObj = this.changeObjRed
        }
        if (newVal === 'edit') {
          this.changeObj = this.filterObjKeys(
            this.changeObjYellow,
            this.redList
          )
        }
      },
      immediate: true,
      deep: true
    }

  },
  created() {
    // 新增获取用户权限
    if (+this.type === 1) {
      this.getAddFeldPermission()
    }
  },
  methods: {
    /**
     * 该组件使用以下混入:
     *
     * 混入方法:
     *
     * goodsFileMixin:
     * - getFeldPermission()  获取用户字段权限
     * - hasPermission()  根据权限判断是否展示当前字段
     * - isFieldDisabled()  根据权限判断是否禁用当前字段
     * - filterHideFormdata()  过滤已隐藏字段的保存数据
     *
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */
    checkPermission,
    deepClone,
    changeSkuGoodsType() {
      if (this.formData.sku_goods_type === 2) {
        if (!this.formData.brand_code) {
          this.formData.brand_code = 'B3675'
          this.formData.brand_name = '无品牌'
          this.remoteBrand('无品牌')
          this.formData.wdt_brand_id = '3917'
          this.GetCfdaList()
        } else {
          this.remoteBrand('无品牌')
        }
      }
    },

    // 新增的时候获取权限
    getAddFeldPermission() {
      GetFieldPermissions().then(res => {
        this.getFeldEditPermission(res.data.res_content)
        this.getFeldPermission(res.data.res_content)
      })
    },

    /**
     * @description: 变更货品类型
     * @param {*} val 变更后的值
     * @return {*}
     */
    changeGoodsType(val) {
      // 「固定资产类物料」「其他间采类物料」「成本分摊费用类物料」
      // - 「货品阶段 goods_stage」默认为：已定价。不可修改
      // - 「采购类型 purchase_way」默认为：采购直买。不可修改
      this.$set(this.formData, 'purchase_way', val > 4 ? 4 : '')
      this.$set(this.formData, 'goods_stage', val > 4 ? '4' : null)
      this.key += 1
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
    },

    preventE(e) {
      const key = e.key
      if (key === 'e' || key === 'E') {
        e.returnValue = false
        return false
      }
      return true
    },

    calValidityDays(shelf, unit) {
      let count = 0
      if (this.formData[unit] === 20 && this.formData[shelf]) {
        if (this.formData[shelf] < 12) {
          count = this.formData[shelf] * 30
        } else {
          const sh = parseInt(this.formData[shelf] / 12)
          const rest = this.formData[shelf] % 12
          count = 365 * sh + rest * 30
        }
      }
      if (this.formData[unit] === 10) {
        count = this.formData[shelf]
      }
      return count
    },

    specialInput(value) {
      const key = 'length'
      this.formData[key] = this.formData[key].replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3')
    },

    blurInput(key) {
      if (this.formData[key]) {
        const value = this.formData[key].replace(/\./g, '')
        if (parseInt(value) === 0) {
          this.formData[key] = null
        }
      }
    },

    focusGoodsName() {
      if (this.formData.brand_name && this.formData.brand_code) {
        if (!this.formData.goods_name) {
          this.$set(this.formData, 'goods_name', this.formData.brand_name + ' ')
        }
      }
    },

    async blurGoodsName() {
      await this.$nextTick()
      if (this.formData.brand_name && this.formData.goods_name.replace(/\s*/g, '') === this.formData.brand_name.replace(/\s*/g, '')) {
        this.$set(this.formData, 'goods_name', '')
      }
    },

    // 更新级联组件-业务分类
    handleKey() {
      this.key++
    },

    async getFormData() {
      const saveSkuFormdata = await this.filterHideFormdata(this.formData) // 过滤隐藏字段
      // skuObj.financial_property_id是数组的时候处理
      if (saveSkuFormdata.financial_property_id && Array.isArray(saveSkuFormdata.financial_property_id)) {
        saveSkuFormdata.financial_property_id = saveSkuFormdata.financial_property_id[saveSkuFormdata.financial_property_id.length - 1]
      }
      this.$emit('getForm', saveSkuFormdata)
    },

    // 复制
    copyDoc() {
      this.formData.id = 0
      this.formData.source_no = ''
      this.formData.status = 20
      const { file_url } = this.formData
      if (file_url) {
        this.formData.Files = [{ file_url }]
        this.formData.file_url = file_url
      }
      this.CfdaDisabled = false
      this.changeObj = {}
      this.changeObjYellow = {}
    },

    // 日期修改
    dateChange() {
      const _this = this
      this.pickerOptions = {
        // 日期禁用
        disabledDate(date) {
          return (
            date.getTime() < new Date(_this.importForm.approval_date).getTime()
          )
        }
      }
      if (this.importForm.approval_expired_date) {
        const enactDateBeginText = new Date(
          this.importForm.approval_date
        ).getTime()
        const enactDateEndText = new Date(
          this.importForm.approval_expired_date
        ).getTime()
        if (enactDateBeginText >= enactDateEndText) {
          this.importForm.approval_expired_date = ''
        }
      }
    },

    // 批文无限期
    handleCheckSelect() {
      if (this.checked) {
        this.importForm.approval_expired_date = '9999-12-31'
        this.$refs.importForm.clearValidate('approval_expired_date')
      } else {
        this.importForm.approval_expired_date = ''
      }
    },

    // 校验批准文号是否存在
    approvalNoBlur() {
      CheckCfda({
        approval_no: this.importForm.approval_no
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.showTips = false
        } else {
          this.showTips = true
        }
      })
    },

    // 保存cfda
    submitCfdaFile() {
      this.$refs['importForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          if (this.checked) {
            this.importForm.is_unlimited = 1
          } else {
            this.importForm.is_unlimited = 0
          }
          this.importForm.goods_no = this.formData.goods_no
          AddCfdaByProduct(this.importForm)
            .then((res) => {
              this.loading = false
              if (+res.data.res_status_code === 0) {
                // 查询cfda下拉数据源
                this.GetCfdaList()
                // 新增成功之后默认显示更新的这条数据
                this.formData.cfda_id = res.data.res_content.id
                this.$message({
                  type: 'success',
                  message: '新增成功'
                })
                this.dialogUploadVisible = false
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
            .catch((res) => {})
        }
      })
    },

    // 上传sku图片回调
    changeImgFiles(fileArr) {
      this.formData.Files = fileArr || []
      if (fileArr.length > 0) {
        this.formData.file_url = fileArr[0].file_url
      } else {
        this.formData.file_url = ''
      }
    },

    changeFile(i) {
      this.$set(this.importForm, 'file_path', i)
    },

    changeNode(node) {
      if (node) {
        this.formData.property_id = node.slice(-1)[0]
        // 根据业务分类获取采购分类
        const list = this.generateList.filter(item => item.id === this.formData.property_id)
        if (list && list.length > 0 && list[0].purchase_property_ids) {
          const arr = list[0].purchase_property_ids
          this.$set(this.formData, 'purchaseList', arr)
          this.refreshPurchaseKey()
        }

        // 根据业务分类获取财务分类名称
        this.getFinancialPropertyByPropertyId(this.formData.property_id)
      }
    },

    // 根据业务分类获取财务分类名称---新
    getFinancialPropertyByPropertyId(property_id) {
      if (property_id) {
        const params = {
          propertyId: property_id
        }
        GetFinancialPropertyByPropertyId(params).then((response) => {
          if (response.data.res_status_code === '0') {
            if (response.data.res_content) {
              const { id, propertyValue } = response.data.res_content
              this.formData.financial_property_id = id
              this.formData.financial_classification = propertyValue
              this.formData.finance_property_value = propertyValue
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
    },

    // 加载cfda下拉框
    GetCfdaList() {
      GetCfdaList({
        wdt_brand_id: this.formData.wdt_brand_id
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.CfdaDropList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 业务分类子节点是否禁用
     * @param {*} item 当前树节点
     * @param {*} formData 表单数据
     * @return {*}
     */
    isLeafDisabled(formData, item, parentDisabled = false) {
      const { property_value, status, property_level } = item

      // 如果父节点被禁用，则子节点也被禁用
      if (parentDisabled) {
        return true
      }

      // 如果节点状态为 10，则无论其他条件如何，该节点都应该被禁用
      if (status === 10) {
        return true
      }

      // 当 formData.sku_goods_type > 4 时，只有第一层且符合条件的节点不被禁用
      if (formData.sku_goods_type > 4) {
        if (property_level === 0) {
          // 如果是第一层节点，检查 property_value 是否在指定列表中
          return !this.indirectProcurementBusinessCategoryList.includes(property_value)
        } else {
          // 对于非第一层节点，继承其父节点的禁用状态
          return parentDisabled
        }
      }

      // 如果以上条件都不满足，则默认不禁用节点
      return false
    },

    /**
     * @description: 财务分类：级联子节点生成
     * @param {*} node 子节点
     * @param {*} resolve
     * @return {*}
     */
    async generateData(node, resolve) {
      const { level, data = {}} = node
      const { value } = data
      const params = level >= 1 ? { parent_id: value, level: level } : { parent_id: 0, level: 0 }
      try {
        const response = await GetSecond(params)
        const res_content = response.data.res_content || []
        // 使用 this.$nextTick 来确保数据已经准备好
        this.$nextTick(() => {
          const nodes = res_content.map((item) => {
            const isLeaf = item.is_need_child
            const parentDisabled = node.level > 0 ? node.disabled : false
            return {
              label: item.property_value,
              value: item.id,
              leaf: !isLeaf,
              disabled: this.isLeafDisabled(this.formData, item, parentDisabled)
            }
          })
          this.generateList = res_content
          resolve(nodes)
        })
      } catch (error) {
        this.$message.error('获取数据失败', error)
      }
    },

    // 更改货品阶段，需清空cfda,重置溯源为否
    changeStage(value) {
      if (this.arrDisableGoodsStage.includes(value)) {
        this.formData.cfda_id = ''
        this.formData.is_trace_bind = 2
      }
    },

    // 表单数据格式化
    formatData() {
      this.formData.goods_stage = this.formData.goods_stage + ''
      this.changeStage()
      // 存储详情货品阶段
      this.before_goods_stage = this.formData.goods_stage
      this.arrTransferInt.forEach((key) => {
        if (this.formData[key] && this.formData[key] !== null) {
          this.formData[key] = Number(this.formData[key])
        }
      })
      this.handleKey()
      this.refreshPurchaseKey()
      this.remoteSpu(this.formData.spu_no)
      this.remoteSeries(this.formData.series_no)
      this.remoteProducerNo(this.formData.producer_name) // 回显生产商
      this.remoteBrand(this.formData.brand_name)
      // 格式化file
      const { file_url } = this.formData
      if (file_url) {
        this.formData.Files = [{ file_url: this.formData.file_url }]
      }
      // 加载cfda下拉数据源
      this.GetCfdaList()
      if (this.formData.cfda_id) {
        this.CfdaDisabled = true
      }
      this.$emit('finish')
    },

    // 初始化数据，请求接口
    initInfo() {
      GetBaseData({
        codetypes:
          'GoodsBusinessClassRole,goods_stage,GoodsTraceBindRole,abc_class,retail_price,purchase_team_group_qhyl,gift_property,IndirectProcurementBusinessCategory,MarketingTag,currency'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          const GoodsTraceBindRole = []
          this.baseInfo = { ...this.baseInfo, ...response.data.res_content }
          this.baseInfo.GoodsTraceBindRole.forEach((element) => {
            GoodsTraceBindRole.push(element.value)
          })
          this.GoodsTraceBindRole = [...GoodsTraceBindRole]
          this.indirectProcurementBusinessCategoryList =
            this.baseInfo.IndirectProcurementBusinessCategory.map(
              (item) => item.value
            )
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseDataInt({
        codetypes:
          'ProductAttr,GoodsIsTraceBind,is_batch_manage,is_validity_manage,GoodsPurchaseWay,ValidityUnit,MasterSampleLabel,common_bool'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = { ...this.baseInfo, ...response.data.res_content }
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 获取单位的下拉数据源
      GetUnitList().then((res) => {
        if (res.data.res_status_code === '0') {
          const temp = {}
          temp.measname = res.data.res_content
          this.baseInfo = { ...this.baseInfo, ...temp }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })

      // 获取货品类型的下拉数据源
      GetCategoryTypeList().then((res) => {
        if (res.data.res_status_code === '0') {
          const temp = {}
          temp.sku_goods_type = res.data.res_content
          this.baseInfo = { ...this.baseInfo, ...temp }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    getFinancialPropertyTree() {
      // 获取货品类型的下拉数据源
      GetFinancialPropertyTree().then((res) => {
        if (res.data.res_status_code === '0') {
          this.financialPropertyTree = this.processTree(res.data.res_content)
          if (this.formData.financial_property_id) {
            const id = this.findParentById(
              this.financialPropertyTree,
              Number(this.formData.financial_property_id)
            )
            this.$set(this.formData, 'financial_property_id', id)
          }else {
            this.$set(this.formData, 'financial_property_id', [])
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 级联数据处理，根据最后一级数据 获取选中数组['qt_qt'] -----> ['qt','qt_qt']
    findParentById(nodes, childId, parentId = null) {
      for (const node of nodes) {
        if (node.id === childId) {
          // 当找到子节点时，返回一个包含父节点ID和子节点ID的数组
          return [parentId, node.id]
        }
        if (node.children && node.children.length > 0) {
          // 如果当前节点有子节点，递归搜索这些子节点
          const result = this.findParentById(node.children, childId, node.id)
          if (result) {
            // 如果在子节点中找到了匹配的节点，返回结果
            return result
          }
        }
      }
      // 如果在当前分支中没有找到匹配的节点，返回null
      return null
    },

    // 树形结构置空
    processTree(tree) {
      tree.forEach((node) => {
        if (node.children && node.children.length === 0) {
          node.children = null
        } else if (node.children) {
          this.processTree(node.children)
        }
      })
      return tree
    },

    changeSpu(spu_no) {
      // 当sku状态为正常时，选择为无，不要更改其他内容
      if (+this.formData.status === 40) return
      const spuList = [...this.spuList]
      const list = spuList.filter(item => item.spu_no === spu_no)
      const { spu_type, brand_code, brand_name, property_id, property_ids } = list[0]
      this.$set(this.formData, 'sku_goods_type', spu_type)
      // 当sku状态为草稿时，带出所属品牌
      if (+this.formData.status === 20) {
        this.$set(this.formData, 'brand_code', brand_code) // 货品品牌
        this.$set(this.formData, 'brand_name', brand_name)
      }
      this.$set(this.formData, 'property_id', property_id)
      this.$set(this.formData, 'businessClfList', property_ids)
      if (property_ids) {
        this.lazyProps.lazyLoad(this.firstNode, this.firstResolve)
      }
      const brandList = []
      brandList.push({
        brand_code,
        brand_name
      })
      this.$set(this, 'brandList', brandList)
    },

    /**
     * @description:SPU远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteSpu(query) {
      if (query && query !== '无') {
        this.GetSpuList(query)
      } else {
        this.spuList = []
      }
    },

    /**
     * @description: 获取SPU
     * @param {*} name
     * @return {*}
     */
    GetSpuList(name) {
      const { brand_code, status } = this.formData
      // 当SKU已经变为【状态：正常】的时候，只能获取当前品牌下的SPU
      GetSpu({ keyWord: name, brand_code: +status === 40 ? brand_code : '' }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.spuList = res.data.res_content || []
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteBrand(query) {
      if (query) {
        this.GetBrandList(query)
      } else {
        this.brandList = []
      }
    },

    /**
     * @description: 获取品牌
     * @param {*} name
     * @return {*}
     */
    GetBrandList(name) {
      GetBrandList({ brand_name: name, is_use: false, status: 40 }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.brandList = res.data.res_content
          this.initBrandList = [...this.brandList]
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: sku远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteSku(query) {
      if (query) {
        this.GetSkuList(query)
      } else {
        this.skuList = []
      }
    },

    /**
     * @description: 获取sku
     * @param {*} name
     * @return {*}
     */
    GetSkuList(name) {
      GetSkuNo({ goods_no: name }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.skuList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 产品系列远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteSeries(query) {
      if (query) {
        this.GetSeriesList(query)
      } else {
        this.brandList = []
      }
    },

    /**
     * @description: 获取产品系列
     * @param {*} name
     * @return {*}
     */
    GetSeriesList(name) {
      GetSeries({ keyWord: name, is_use: false }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.seriesList = res.data.res_content
          this.initBrandList = [...this.brandList]
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 生产商远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteProducerNo(query) {
      if (query) {
        this.GetProducerList(query)
      } else {
        this.ProducerList = []
      }
    },

    /**
     * @description: 获取生产商
     * @param {*} name
     * @return {*}
     */
    GetProducerList(name) {
      ProviderGetList({ keyword: name }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.ProducerList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    changeBrand() {
      if (!this.formData.brand_code) {
        this.brandList = []
      } else {
        const findItem = this.initBrandList.find(
          (item) => item.brand_code === this.formData.brand_code
        )
        if (findItem) {
          this.formData.brand_name = findItem.brand_name
          this.formData.wdt_brand_id = findItem.wdt_brand_id
          this.GetCfdaList()
        }
      }
    },

    // 鼠标移入
    mouseoverType(str) {
      if (str === 'spu_no') {
        this.spuList = [{ spu_no: '无', spu_name: '无' }]
      }
      if (Object.keys(this.changeObj).includes(str)) {
        if (str === 'status' && !this.applyId) {
          return
        }
        const flag = 'show_' + str
        this[flag] = true
      }
    },

    // 鼠标离开
    mouseleaveType(str) {
      const flag = 'show_' + str
      this[flag] = false
    },

    async initFormData(formData, fieldPermissionList) {
      const obj = {}
      if (formData.property_ids) {
        const arr = formData.property_ids
        this.$set(formData, 'businessClfList', arr)
      }

      // 采购分类
      if (formData.purchase_property_ids) {
        const arr = formData.purchase_property_ids
        this.$set(formData, 'purchaseList', arr)
      }


        this.getFinancialPropertyTree()

      // 获取用户字段权限
      this.getFeldPermission(fieldPermissionList)
      this.getFeldEditPermission(fieldPermissionList)

      await this.getLockInfo(formData)
      if (this.applyId) {
        // 查询当前变更字段
        GetChangeApplyCurrentFiled({
          id: this.applyId
        }).then((response) => {
          if (response.data.res_status_code === '0') {
            this.redList = response.data.res_content.map((item) => item.value)
            const changeArr = response.data.res_content
            let isChangeCfy = false
            changeArr.forEach((item) => {
              const key = item.value
              if (key === 'property_id' || key === 'purchase_property_id') {
                isChangeCfy = true
              }
              obj[key] = item.current_value
              this.changeObjRed[key] = item.title
            })
            // 去除当前变更单字段
            this.formData = { ...formData, ...obj }
            this.$forceUpdate()
            if (isChangeCfy) {
              this.formData.businessClfList = JSON.parse(this.formData.property_id)
              this.formData.property_id = this.formData.businessClfList[ this.formData.businessClfList.length - 1]
              if (this.formData.purchase_property_id) {
                this.formData.purchaseList = JSON.parse(this.formData.purchase_property_id)
                if (this.formData.purchaseList.length > 0) {
                  this.formData.purchase_property_id = this.formData.purchaseList[ this.formData.purchaseList.length - 1]
                }
              }
            }
            this.getBrandName(this.formData.brand_code)
            this.remoteProducerNo(this.formData.producer_no) // 变更申请单根据变更内容远程搜索下拉回显
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.formData = formData
        this.getBrandName(this.formData.brand_code)
      }
    },

    // 编辑时去除本次变更单字段禁用交互
    filterObjKeys(obj, keys) {
      return Object.keys(obj).reduce((newData, key) => {
        if (!keys.includes(key)) {
          newData[key] = obj[key]
        }
        return newData
      }, {})
    },

    getLockInfo(formData) {
      // 锁定字段
      GetChangeApplyEditFiled({
        business_id: formData.id,
        business_type: 13
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          const changeArr = response.data.res_content
          changeArr.forEach((item) => {
            const key = item.value
            this.changeObjYellow[key] = item.title
          })
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 提交
    async submitForm(submitType) {
      const { brand_name, goods_name } = this.formData
      if (brand_name && goods_name && goods_name.replace(/\s*/g, '') === brand_name.replace(/\s*/g, '')) {
        this.$set(this.formData, 'goods_name', '') // 重置货品名称
      }
      const rules = await this.getValidateFormRules(submitType) // 获取校验规则
      const filteredRules = await this.getMandatoryFieldProcessing(rules) // 过滤隐藏字段的校验规则
      // / 先清除表单的验证状态
      this.$refs['ruleForm'].clearValidate()
      // 更新校验规则
      this.$set(this, 'rules', filteredRules)
      this.formData.validity_days = this.calValidityDays('shelf_life', 'validity_unit') // 计算有效期天数
      this.formData.warning_validity_days = this.calValidityDays('warning_shelf_life', 'warning_validity_unit') // 计算有效期天数
      this.$nextTick(() => {
        this.$refs['ruleForm'].validate(async valid => {
          if (valid) {
             // 处理purchase_property_id
            if (this.formData.purchaseList) {
              this.formData.purchase_property_id = this.formData.purchaseList[this.formData.purchaseList.length - 1]
            }

            const saveSkuFormdata = await this.filterHideFormdata(this.formData) // 过滤隐藏字段

            // 新增的时候处理financial_property_id
            if (+this.$route.query.type !== 1) {
              // 级联选择，当选择的是最后一级时，financial_property_id为最后一级的id，否则为''
              const skuObj = deepClone(saveSkuFormdata)
              // skuObj.financial_property_id是数组的时候处理
              if (Array.isArray(skuObj.financial_property_id)) {
                skuObj.financial_property_id = skuObj.financial_property_id[skuObj.financial_property_id.length - 1]
              }
              this.$emit('saveCmtSku', skuObj)
            } else {
              this.$emit('saveCmtSku', saveSkuFormdata)
            }
          } else {
            return false
          }
        })
      })
    },

    // 添加cfda
    handleOpen() {
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.$refs.importForm.clearValidate()
      })
      this.importForm = {
        approval_no: '',
        approval_date: '',
        approval_expired_date: '',
        file_path: ''
      }
      this.showTips = false
      this.checked = false
    },

    // 根据品牌code获取对应名称
    getBrandName(brand_code) {
      GetBrandList({ brand_code: brand_code, is_use: false }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.brandList = res.data.res_content
          this.initBrandList = [...this.brandList]
          this.formData.brand_name = res.data.res_content[0].brand_name
          this.formatData()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    getCommonFields() {
      return [
        { name: 'sku_goods_type', message: '请填写货品类型' },
        { name: 'goods_name', message: '请填写货品名称' }
      ]
    },

    getSubmitFields() {
      return [
        ...this.getCommonFields(),
        { name: 'brand_code', message: '请填写货品品牌' },
        { name: 'purchase_way', message: '请选择采购类型' },
        { name: 'goods_stage', message: '请选择货品阶段' },
        { name: 'spu_no', message: '请填写SPU名称' }
      ]
    },

    getJianCaiWuLiaoFields() {
      return [
        ...this.getCommonFields(),
        { name: 'property_id', message: '请选择业务分类' },
        { name: 'maple_unit_id', message: '请填写显示单位' },
        { name: 'wdt_spec_no', message: '请填写SKU编码' }
      ]
    },

    getsubmitApprovalSpecialRules() {
      return [
        ...this.getCommonFields(),
        { name: 'brand_code', message: '请填写货品品牌' },
        { name: 'purchase_way', message: '请选择采购类型' },
        { name: 'goods_stage', message: '请选择货品阶段' },
        { name: 'property_id', message: '请选择业务分类' },
        { name: 'wdt_spec_no', message: '请填写货品编码' },
        { name: 'maple_unit_id', message: '请填写显示单位' },
        { name: 'brand_group_name', message: '请选择采购组' },
        { name: 'spu_no', message: '请填写SPU名称' }
      ]
    },

    getSubmitApprovalFields() {
      return [
        ...this.getsubmitApprovalSpecialRules(),
        { name: 'barcode', message: '请填写主条码' },
        { name: 'spec_name', message: '请填写规格名称' }
      ]
    },

    // 间采物料校验规则
    jianCaiWuLiaoRules() {
      return this.generateRules(this.getJianCaiWuLiaoFields())
    },

    // 提交校验规则
    submitRules() {
      return this.generateRules(this.getSubmitFields())
    },

    // 提交审批校验规则（货品类型为产品时）
    submitApprovalRules() {
      return this.generateRules(this.getSubmitApprovalFields())
    },

    // 提交审批特殊校验规则（货品类型非产品时）
    submitApprovalSpecialRules() {
      return this.generateRules(this.getsubmitApprovalSpecialRules())
    },

    /**
   * 动态生成验证规则
   * @param {Array} fields - 包含字段名称和验证消息的数组
   * @returns {Object} rules - 生成的验证规则对象
   */
    generateRules(fields) {
      const rules = {}
      fields.forEach(field => {
        rules[field.name] = [
          { required: !this.isFieldDisabled(field.name), message: field.message, trigger: ['blur', 'change'] }
        ]
      })
      return rules
    },

    filesChangeFile(fileArr) {
      this.formData.Images = fileArr || []
    },

    getValidateFormRules(submitType) {
      let rules = {}
      const { sku_goods_type } = this.formData
      if (sku_goods_type > 4) {
        rules = this.jianCaiWuLiaoRules()
        rules.wdt_spec_no[0].required = sku_goods_type !== 7
      } else {
        if (submitType === 1) {
          rules = deepClone(sku_goods_type === 0 ? this.submitApprovalRules() : this.submitApprovalSpecialRules())
        } else {
          rules = this.submitRules()
        }
      }
      return rules
    }
  }
}
</script>
<style lang="scss" scoped>
::v-deep .el-form-item__content {
  display: flex;
  align-items: center;
}
::v-deep .el-icon-warning {
  display: none;
  line-height: 28px;
}
.sp-row {
  ::v-deep .el-input-group__prepend,
  ::v-deep .el-input-group__append {
    background: none;
    border: none;
    padding-right: 0;
    padding-left: 10px;
    color: #606266;
  }
  ::v-deep .el-input-group__append {
    padding-right: 8px;
  }
  ::v-deep .el-input-group--prepend {
    .el-input__inner {
      border: none;
      padding-left: 5px;
    }
  }
  ::v-deep .el-form-item.is-error .el-input-group {
    border-color: #f56c6c;
  }
  ::v-deep .el-form-item__content .el-input-group {
    border: 1px solid #ebeef5;
  }
}
.upload-file{
margin-left: 20px;
}
::v-deep .big-file { .file_list {
  width: 200px;
  height: 190px;
  .uploadbox {
    width: 200px;
    .upload {
      width: 200px;
      height: 190px;
      img {
        width: 200px;
        height: 190px;
      }
    }
    .filename{
      line-height: 20px;
    }
  }
}
}

.common-waring-area {
  margin-bottom: 22px;
}
.tips {
  color: WHITE;
  font-size: 12px;
  line-height: 1;
  background: #f59a23;
  padding-top: 4px;
  position: absolute;
  bottom: 100%;
  left: 0;
}
.red {
  ::v-deep .el-form-item__label {
    color: red;
  }
  .tips {
    background: red;
  }
}

.upload {
  width: 100px;
  height: 377px;
}
.yellow {
  ::v-deep .el-input--mini {
    border-color: #f59a23 !important;
    & .el-input__inner {
      border-color: #f59a23;
    }
  }
}
.special-item,
.width-max {
  width: 100%;
  height: 28px;
  ::v-deep .el-select{
    width:100%
  }
}
.cfda-button {
  margin-left: 5px;

}
.cfda {
  display: flex;
}
.quantity_unit {
  width: 70px!important;
}
.quantity_unitCM {
  width: 27px!important;
}
.tips_file_url{
left: auto;
}
.width-input{
 ::v-deep .el-input-group__append{
     padding: 0 18px;
 }

}
.quantity{
  width:100%
}
.quantity-input{
 ::v-deep .el-input-group__append{
    padding: 0 16.5px;
 }
}
/deep/ .el-input__inner::-webkit-outer-spin-button,

 /deep/ .el-input__inner::-webkit-inner-spin-button {

 -webkit-appearance: none;

 }
.black { color: #303133;
}

</style>
<style lang="scss">
.el-cascader-class .el-cascader-menu__wrap{
 height: 400px !important;
}
</style>
