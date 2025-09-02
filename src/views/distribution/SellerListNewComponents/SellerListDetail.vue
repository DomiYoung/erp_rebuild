<template>
  <!-- 这里是待审核，已审核，停用页面 -->
  <div class="padding-10-container hlDetail-card-class">
    <div v-loading="detailLoading" class="main_body">
      <div class="main_body_content">
        <div class="title">查看分销平台客户详情--{{ title }}</div>
        <el-divider content-position="left">基础信息</el-divider>
        <div class="flex_row">
          <div class="row">
            <div v-if="row.audit_status === 1">
              <span :style="{ background: customer_subject_isblack === 1 ? '#FF8888 ' : '' }" class="font_w">客户主体</span>
              <span :style="{ background: customer_subject_isblack === 1 ? '#FF8888' : '' }" class="row_span">{{ form.company_name }}</span>
            </div>
            <div v-else>
              <span :style="{ background: change_list.includes('company_name') ? '#80ffff' : '' }" class="font_w">客户主体</span>
              <span :style="{ background: change_list.includes('company_name') ? '#80ffff' : '' }" class="row_span">{{ form.company_name }}</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('company_name')">
                <span style="color: #ccc; text-decoration: line-through" class="font_w">客户主体</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.company_name }}</span>
              </div>
            </div>

            <span>
              <el-tag v-if="form.name_type === 1" type="success">个人</el-tag>
              <el-tag v-if="form.name_type === 0" type="primary">企业</el-tag>
            </span>
          </div>
          <div class="flex_row1">
            <div>
              <div v-if="row.audit_status === 1">
                <span :style="{ background: seller_nickname_isBlack === 1 ? '#FF8888 ' : '' }" class="font_w">客户网名</span>
                <span :style="{ background: seller_nickname_isBlack === 1 ? '#FF8888 ' : '' }" class="row_span">{{ form.seller_nickname }}</span>
              </div>
              <div v-else>
                <span :style="{ background: change_list.includes('seller_nickname') ? '#80ffff' : '' }" class="font_w">客户网名</span>
                <span :style="{ background: change_list.includes('seller_nickname') ? '#80ffff' : '' }" class="row_span">{{ form.seller_nickname }}</span>
                <!-- 曾用信息 -->
                <!-- <div v-if="this.change_list.includes('seller_nickname')">
                    <span style="color: #ccc; text-decoration: line-through">客户网名</span>
                    <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.seller_nickname }}</span>
                  </div> -->
              </div>
              <div v-if="showNetname">
                <span style="color: #ccc; margin-left: -30px" class="font_w">客户曾用网名</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ history_content_nickname }}</span>
                <el-button type="text" class="viewMore" @click="viewMore('seller_nickname')">查看更多</el-button>
              </div>
            </div>
          </div>
          <div class="flex_row1">
            <div>
              <div v-if="row.audit_status === 1">
                <span :style="{ background: seller_shop_isblack === 1 ? '#FF8888 ' : '' }" class="font_w">店铺名称</span>
                <span :style="{ background: seller_shop_isblack === 1 ? '#FF8888 ' : '' }" class="row_span">{{ form.seller_shop }}</span>
              </div>
              <div v-else>
                <span :style="{ background: change_list.includes('seller_shop') ? '#80ffff' : '' }" class="font_w">店铺名称</span>
                <span :style="{ background: change_list.includes('seller_shop') ? '#80ffff' : '' }" class="row_span">{{ form.seller_shop }}</span>
              </div>

              <div v-if="showShop">
                <span style="color: #ccc; margin-left: -15px" class="font_w">店铺曾用名</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ history_content_shop }}</span>
                <el-button type="text" class="viewMore" @click="viewMore('seller_shop')">查看更多</el-button>
              </div>
            </div>
          </div>
        </div>
        <div class="flex_row">
          <div class="row">
            <span :style="{ background: change_list.includes('platform_id') ? '#80ffff' : '' }" class="plateform font_w">平台</span>
            <span v-if="form.platform_id === -1" :style="{ background: change_list.includes('platform_id') ? '#80ffff' : '' }" class="row_span">全部</span>
            <span v-if="form.platform_id === 1" :style="{ background: change_list.includes('platform_id') ? '#80ffff' : '' }" class="row_span">线上</span>
            <span v-if="form.platform_id === 2" :style="{ background: change_list.includes('platform_id') ? '#80ffff' : '' }" class="row_span">线下</span>
            <span v-if="form.platform_id === 3" :style="{ background: change_list.includes('platform_id') ? '#80ffff' : '' }" class="row_span">国际</span>
            <span v-if="form.platform_id === 4" :style="{ background: change_list.includes('platform_id') ? '#80ffff' : '' }" class="row_span">其它</span>
          </div>
          <div>
            <span :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_left font_w">渠道</span>
            <span v-if="form.fx_customers_chanel_id === 1" :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_span">拼多多</span>
            <span v-if="form.fx_customers_chanel_id === 2" :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_span">淘宝</span>
            <span v-if="form.fx_customers_chanel_id === 3" :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_span">京东</span>
            <span v-if="form.fx_customers_chanel_id === 4" :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_span">唯品会</span>
            <span v-if="form.fx_customers_chanel_id === 5" :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_span">小红书</span>
            <span v-if="form.fx_customers_chanel_id === 6" :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_span">其它</span>
            <span v-if="form.fx_customers_chanel_id === 7" :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_span">抖音</span>
            <span v-if="form.fx_customers_chanel_id === 8" :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_span">快手</span>
            <span v-if="form.fx_customers_chanel_id === 9" :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_span">蘑菇街</span>
            <span v-if="form.fx_customers_chanel_id === 10" :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_span">考拉</span>
            <span v-if="form.fx_customers_chanel_id === 11" :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_span">微商</span>
            <span v-if="form.fx_customers_chanel_id === 12" :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_span">app</span>
            <span v-if="form.fx_customers_chanel_id === 13" :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_span">公众号</span>
            <span v-if="form.fx_customers_chanel_id === 14" :style="{ background: change_list.includes('fx_customers_chanel_id') ? '#80ffff' : '' }" class="row_span">小程序</span>
            <!-- 曾用信息 -->
            <div v-if="change_list.includes('fx_customers_chanel_id')">
              <span style="color: #ccc; text-decoration: line-through" class="font_w">渠道</span>
              <span v-if="form.fx_customers_chanel_id === 1" class="row_span" style="color: #ccc; text-decoration: line-through">拼多多</span>
              <span v-if="form.fx_customers_chanel_id === 2" class="row_span" style="color: #ccc; text-decoration: line-through">淘宝</span>
              <span v-if="form.fx_customers_chanel_id === 3" class="row_span" style="color: #ccc; text-decoration: line-through">京东</span>
              <span v-if="form.fx_customers_chanel_id === 4" class="row_span" style="color: #ccc; text-decoration: line-through">唯品会</span>
              <span v-if="form.fx_customers_chanel_id === 5" class="row_span" style="color: #ccc; text-decoration: line-through">小红书</span>
              <span v-if="form.fx_customers_chanel_id === 6" class="row_span" style="color: #ccc; text-decoration: line-through">其它</span>
              <span v-if="form.fx_customers_chanel_id === 7" class="row_span" style="color: #ccc; text-decoration: line-through">抖音</span>
              <span v-if="form.fx_customers_chanel_id === 8" class="row_span" style="color: #ccc; text-decoration: line-through">快手</span>
              <span v-if="form.fx_customers_chanel_id === 9" class="row_span" style="color: #ccc; text-decoration: line-through">蘑菇街</span>
              <span v-if="form.fx_customers_chanel_id === 10" class="row_span" style="color: #ccc; text-decoration: line-through">考拉</span>
              <span v-if="form.fx_customers_chanel_id === 11" class="row_span" style="color: #ccc; text-decoration: line-through">微商</span>
              <span v-if="form.fx_customers_chanel_id === 12" class="row_span" style="color: #ccc; text-decoration: line-through">app</span>
              <span v-if="form.fx_customers_chanel_id === 13" class="row_span" style="color: #ccc; text-decoration: line-through">公众号</span>
              <span v-if="form.fx_customers_chanel_id === 14" class="row_span" style="color: #ccc; text-decoration: line-through">小程序</span>
            </div>
          </div>
          <div>
            <span :style="{ background: change_list.includes('shop_level') ? '#80ffff' : '' }" class="font_w">店铺等级</span>
            <span v-if="form.shop_level === '1'" :style="{ background: change_list.includes('shop_level') ? '#80ffff' : '' }" class="row_span">心级</span>
            <span v-if="form.shop_level === '2'" :style="{ background: change_list.includes('shop_level') ? '#80ffff' : '' }" class="row_span">钻级</span>
            <span v-if="form.shop_level === '3'" :style="{ background: change_list.includes('shop_level') ? '#80ffff' : '' }" class="row_span">蓝冠级</span>
            <span v-if="form.shop_level === '4'" :style="{ background: change_list.includes('shop_level') ? '#80ffff' : '' }" class="row_span">金冠级</span>
            <span v-if="form.shop_level === ''" class="row_span" style="font-size: 13px; color: #b8741a">未填写</span>
          </div>
        </div>
        <div class="flex_row">
          <div class="row">
            <div v-if="row.audit_status === 1">
              <span :style="{ background: wwid_isblack === 1 ? '#FF8888 ' : '' }" style="padding-left: 12px" class="font_w">旺旺ID</span>
              <span v-if="form.wwid" :style="{ background: wwid_isblack === 1 ? '#FF8888 ' : '' }" class="row_span">{{ form.wwid }}</span>
              <span v-else class="row_span" style="font-size: 13px; color: #b8741a">未填写</span>
            </div>
            <div v-else>
              <span :style="{ background: change_list.includes('wwid') ? '#80ffff' : '' }" style="padding-left: 12px" class="font_w">旺旺ID</span>
              <span v-if="form.wwid" :style="{ background: change_list.includes('wwid') ? '#80ffff' : '' }" class="row_span">{{ form.wwid }}</span>
              <span v-else class="row_span" style="font-size: 13px; color: #b8741a">未填写</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('wwid')">
                <span style="color: #ccc; text-decoration: line-through; padding-left: 12px" class="font_w">旺旺ID</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.wwid }}</span>
              </div>
            </div>
          </div>
          <div>
            <div v-if="row.audit_status === 1" style="display:flex" >
              <div :style="{ background: seller_shop_shop_link_isblack === 1 ? '#FF8888 ' : '' }" class="font_w" >店铺链接</div>
              <div v-if="form.seller_shop_shop_link" :style="{ background: seller_shop_shop_link_isblack === 1 ? '#FF8888 ' : '' }" style="word-break:break-all;flex:379px">
                {{ form.seller_shop_shop_link }}
              </div>
              <div v-else style="font-size: 13px; color: #b8741a;margin-left:-360px">未填写</div>
            </div>
            <div v-else >
              <div style="display:flex">
                <div :style="{ background: change_list.includes('seller_shop_shop_link') ? '#80ffff' : '' }" class="font_w" >店铺链接</div>
                <div v-if="form.seller_shop_shop_link" :style="{ background: change_list.includes('seller_shop_shop_link') ? '#80ffff' : '' }" style="word-break:break-all;flex:379px">
                  {{ form.seller_shop_shop_link }}
                </div>
                <div v-else style="font-size: 13px; color: #b8741a;margin-left:-360px">未填写</div>
              </div>

              <!-- 曾用信息 -->
              <div v-if="change_list.includes('seller_shop_shop_link')">
                <span style="color: #ccc; text-decoration: line-through" class="font_w">店铺链接</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.seller_shop_shop_link }}</span>
              </div>
            </div>
          </div>
          <div>
            <span style="display:flex">
              <span :style="{ background: change_list.includes('remark') ? '#80ffff' : '' }" class="font_w" style="width:100px;padding-left:30px">备注</span>
              <span v-if="form.remark" :style="{ background: change_list.includes('remark') ? '#80ffff' : '' }" >{{ form.remark }}</span>
              <span v-else style="font-size: 13px; color: #b8741a;margin-left:-15px">未填写</span>
            </span>

            <!-- 曾用信息 -->
            <div v-if="change_list.includes('remark')">
              <span class="row_left font_w" style="color: #ccc; text-decoration: line-through">备注</span>
              <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.remark }}</span>
            </div>
          </div>
        </div>
        <el-divider content-position="left">关联合同号</el-divider>
        <el-table :row-class-name="tableRowClassNameContract" :data="contract_list" :max-height="200" class="tableRowClassNameContract" border fit highlight-current-row style="margin-top: 10px; width: 100%" header-cell-class-name="headerstyle">
          <el-table-column label="合同编号" width="160" prop="contract_no" align="left">
            <template slot-scope="scope">
              <ContractFile :contract-no="scope.row.contract_no" :can-edit="false" />
            </template>
          </el-table-column>
          <el-table-column label="合同名称" prop="esign_name" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.esign_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="标签" prop="contract_tag_name" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.contract_tag_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="主合同编号" prop="master_contract_no" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.master_contract_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="合同状态" width="160" prop="status_name" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.status_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="签署方" prop="signatory" align="left" >
            <template slot-scope="scope">
              <div v-if="scope.row.signatory">
                <p v-for="(item, index) in scope.row.signatory.split('_')" :key="index" class="mg_0">{{ role[index] }}: {{ item }}</p>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="合同金额" width="90" prop="contract_amout" align="center">
            <template slot-scope="scope">
              <div>
                <span v-if="scope.row.contract_amout == 0">框架合同</span>
                <span v-else>{{ scope.row.contract_amout && amountFormat(scope.row.contract_amout) }}</span>
              </div>
            </template>
          </el-table-column>
          <!-- :render-header="renderHeader1" -->
          <!-- :filters="[{ text: '显示有效期合同', value: 0, }]"
          :filter-multiple = "false"
          :filtered-value ="[0]"
          :filter-method="filterTag" -->
          <!-- (可选，默认显示有效期) -->
          <el-table-column
            label="合同有效期"
            width="220"
            prop="start_sign_time"
            align="left">
            <template slot-scope="scope">
              <span v-if="scope.row.id">
                {{ parseTime(scope.row.start_sign_time, '{y}-{m}-{d}') }} 至 {{ parseTime(scope.row.expire_time, '{y}-{m}-{d}') }}
              </span>
            </template>
          </el-table-column>
          <!-- <el-table-column label="合同类型" width="110" prop="country_type" align="center">
            <template slot-scope="scope">
              <div>
                <el-tag v-if="scope.row.country_type == 1">境内</el-tag>
                <el-tag v-if="scope.row.country_type == 2" type="success">境外</el-tag>
                <el-tag v-if="scope.row.country_type == 3" type="warning">补充协议</el-tag>
              </div>
              <!-- <div v-if="scope.row.old_country_type_name" style="text-decoration: line-through">
                {{ scope.row.old_country_type_name }}
              </div> -->
            <!-- </template>
          </el-table-column> --> -->
          <el-table-column label="创建人" width="100" prop="create_user_name" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.create_user_name }}</span>
              <br />
              <span>{{ parseTime(scope.row.create_time, "{y}-{m}-{d}") }}</span>
            </template>
          </el-table-column>
          <el-table-column label="银行账号" prop="pay_account_list" align="center">
            <template slot-scope="scope">
              <p v-for="(item,index) in scope.row.pay_account_list" :key="index" style="margin: 4px;">
                <span>{{ item.account_name }}</span> <span>{{ item.account_no }}</span> <span>({{ item.is_relation_name }})</span>
              </p>
            </template>
          </el-table-column>
        </el-table>
        <el-divider content-position="left">开票信息</el-divider>
        <div class="flex_row">
          <div class="row">
            <!-- <span v-if="form.is_invoice_info">开票信息</span> -->
            <!-- <span class="row_span" v-if="form.is_invoice_info"><el-checkbox disabled v-trim v-model="form.is_invoice_info"></el-checkbox></span> -->
            <span v-if="!form.is_invoice_info" class="row_span" style="font-size: 13px; color: #b8741a">未设置</span>
          </div>
          <div></div>
          <div></div>
        </div>
        <div v-if="form.is_invoice_info">
          <div v-if="person">
            <div class="flex_row" style="margin-top: -5px">
              <div class="row">
                <span :style="{ background: change_list_info.includes('bank_name') ? '#80ffff' : '' }" class="font_w">开户银行</span>
                <span :style="{ background: change_list_info.includes('bank_name') ? '#80ffff' : '' }" class="row_span">{{ form.bank_name }}</span>
                <!-- 曾用信息 -->
                <div v-if="change_list_info.includes('bank_name')">
                  <span style="color: #ccc; text-decoration: line-through" class="font_w">开户银行</span>
                  <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.invoiceInfoList[0].bank_name }}</span>
                </div>
              </div>
              <div>
                <span :style="{ background: change_list_info.includes('bank_no') ? '#80ffff' : '' }" class="font_w">开户账号</span>
                <span :style="{ background: change_list_info.includes('bank_no') ? '#80ffff' : '' }" class="row_span">{{ form.bank_no }}</span>
                <!-- 曾用信息 -->
                <div v-if="change_list_info.includes('bank_no')">
                  <span style="color: #ccc; text-decoration: line-through" class="font_w">开户账号</span>
                  <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.invoiceInfoList[0].bank_no }}</span>
                </div>
              </div>
              <div></div>
            </div>
          </div>
          <div v-else>
            <div class="flex_row" style="margin-top: -5px">
              <div class="row">
                <span :style="{ background: change_list_info.includes('bank_name') ? '#80ffff' : '' }" class="font_w">开户银行</span>
                <span :style="{ background: change_list_info.includes('bank_name') ? '#80ffff' : '' }" class="row_span">{{ form.bank_name }}</span>
                <!-- 曾用信息 -->
                <div v-if="change_list_info.includes('bank_name')">
                  <span style="color: #ccc; text-decoration: line-through" class="font_w">开户银行</span>
                  <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.invoiceInfoList[0].bank_name }}</span>
                </div>
              </div>
              <div>
                <span :style="{ background: change_list_info.includes('bank_no') ? '#80ffff' : '' }" class="font_w">开户账号</span>
                <span :style="{ background: change_list_info.includes('bank_no') ? '#80ffff' : '' }" class="row_span">{{ form.bank_no }}</span>
                <!-- 曾用信息 -->
                <div v-if="change_list_info.includes('bank_no')">
                  <span style="color: #ccc; text-decoration: line-through" class="font_w">开户账号</span>
                  <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.invoiceInfoList[0].bank_no }}</span>
                </div>
              </div>
              <div>
                <span :style="{ background: change_list_info.includes('enterprise_phone') ? '#80ffff' : '' }" class="font_w">企业电话</span>
                <span :style="{ background: change_list_info.includes('enterprise_phone') ? '#80ffff' : '' }" class="row_span">{{ form.enterprise_phone }}</span>
                <span v-if="!form.enterprise_phone" class="row_span" style="font-size: 13px; color: #b8741a">未填写</span>
                <!-- 曾用信息 -->
                <div v-if="change_list_info.includes('enterprise_phone')">
                  <span style="color: #ccc; text-decoration: line-through" class="font_w">企业电话</span>
                  <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.invoiceInfoList[0].enterprise_phone }}</span>
                </div>
              </div>
            </div>
            <div class="flex_row">
              <div class="row">
                <span :style="{ background: change_list_info.includes('enterprise_address') ? '#80ffff' : '' }" class="font_w">企业地址</span>
                <span :style="{ background: change_list_info.includes('enterprise_address') ? '#80ffff' : '' }" class="row_span">{{ form.enterprise_address }}</span>
                <!-- 曾用信息 -->
                <div v-if="change_list_info.includes('enterprise_address')">
                  <span style="color: #ccc; text-decoration: line-through" class="font_w">企业地址</span>
                  <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.invoiceInfoList[0].enterprise_address }}</span>
                </div>
              </div>
              <div></div>
              <div></div>
            </div>
          </div>
        </div>
        <el-divider content-position="left">主体信息</el-divider>
        <!-- 个人主体信息 -->
        <div v-if="person">
          <div class="flex_row">
            <div class="row">
              <span class="font_w">身份证号</span>
              <span class="row_span">{{ form.legal_person_id_card }}</span>
              <span v-if="!form.legal_person_id_card" style="font-size: 13px; color: #b8741a">未设置</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('legal_person_id_card')">
                <span style="color: #ccc; text-decoration: line-through" class="font_w">身份证号</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.legal_person_id_card }}</span>
              </div>
            </div>
            <div>
              <span style="margin-left: 0px" class="font_w">是否境外</span>
              <span>{{ form.enterprises_type }}</span>
              <span v-if="!form.enterprises_type" style="font-size: 13px; color: #b8741a">未设置</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('enterprises_type')">
                <span style="color: #ccc; text-decoration: line-through; margin-left: 0px" class="font_w">是否境外</span>
                <span style="color: #ccc; text-decoration: line-through">{{ old_data.enterprises_type }}</span>
              </div>
            </div>
            <div>
              <span class="font_w">主体属性</span>
              <span v-if="form.name_type" class="row_span">{{ form.name_type }}</span>
              <span v-else class="row_span" style="font-size: 13px; color: #b8741a">未设置</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('name_type')">
                <span style="color: #ccc; text-decoration: line-through" class="font_w">主体属性</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.name_type }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 公司主体信息 -->
        <div v-else>
          <div class="flex_row">
            <div class="row">
              <span :style="{ background: change_list.includes('company_name') ? '#80ffff' : '' }" class="font_w">公司简称</span>
              <span :style="{ background: change_list.includes('company_name') ? '#80ffff' : '' }" class="row_span">{{ form.company_name }}</span>
              <span v-if="!form.company_name" style="font-size: 13px; color: #b8741a">未设置</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('company_name')">
                <span style="color: #ccc; text-decoration: line-through" class="font_w">公司简称</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.company_name }}</span>
              </div>
            </div>
            <div>
              <span :style="{ background: change_list.includes('legal_person_name') ? '#80ffff' : '' }" class="font_w">法人姓名</span>
              <span :style="{ background: change_list.includes('legal_person_name') ? '#80ffff' : '' }" class="row_span">{{ form.legal_person_name }}</span>
              <span v-if="!form.legal_person_name" style="font-size: 13px; color: #b8741a">未设置</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('legal_person_name')">
                <span style="color: #ccc; text-decoration: line-through" class="font_w">法人姓名</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.legal_person_name }}</span>
              </div>
            </div>
            <div>
              <span :style="{ background: change_list.includes('legal_person_id_card') ? '#80ffff' : '' }" style="margin: -25px" class="font_w">法人身份证号</span>
              <span :style="{ background: change_list.includes('legal_person_id_card') ? '#80ffff' : '' }" class="row_span" style="padding-left: 25px">
                {{ form.legal_person_id_card }}
              </span>
              <span v-if="!form.legal_person_id_card" style="font-size: 13px; color: #b8741a">未设置</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('legal_person_id_card')">
                <span style="color: #ccc; text-decoration: line-through; margin: -25px" class="font_w">法人身份证号</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through; padding-left: 25px">{{ old_data.legal_person_id_card }}</span>
              </div>
            </div>
          </div>
          <div class="flex_row">
            <div class="row">
              <span :style="{ background: change_list.includes('enterprises_type') ? '#80ffff' : '' }" class="row_span font_w" style="margin: 0">是否境外</span>
              <span :style="{ background: change_list.includes('enterprises_type') ? '#80ffff' : '' }" class="row_span">{{ form.enterprises_type }}</span>
              <span v-if="!form.enterprises_type" style="font-size: 13px; color: #b8741a; margin-left: -16px">未设置</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('enterprises_type')">
                <span style="color: #ccc; text-decoration: line-through; margin: 0" class="font_w">是否境外</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.enterprises_type }}</span>
              </div>
            </div>
            <div>
              <span :style="{ background: change_list.includes('registration_no') ? '#80ffff' : '' }" style="margin-left: -118px" class="font_w">注册号/统一社会信用代码</span>
              <span :style="{ background: change_list.includes('registration_no') ? '#80ffff' : '' }" class="row_span">{{ form.registration_no }}</span>
              <span v-if="!form.registration_no" style="font-size: 13px; color: #b8741a">未设置</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('registration_no')">
                <span style="color: #ccc; text-decoration: line-through" class="font_w">注册号/统一社会信用代码</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.registration_no }}</span>
              </div>
            </div>
            <div>
              <span :style="{ background: change_list.includes('registration') ? '#80ffff' : '' }" style="margin-left: 20px" class="font_w">注册地</span>
              <span :style="{ background: change_list.includes('registration') ? '#80ffff' : '' }" class="row_span">{{ form.registration }}</span>
              <span v-if="!form.registration" style="font-size: 13px; color: #b8741a">未设置</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('registration')">
                <span style="color: #ccc; text-decoration: line-through; margin-left: 20px" class="font_w">注册地</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.registration }}</span>
              </div>
            </div>
          </div>
          <div class="flex_row">
            <div class="row">
              <span :style="{ background: change_list.includes('period_start') ? '#80ffff' : '' }" style="margin-left: -18px" class="font_w">营业期限起</span>
              <span v-if="form.period_start && form.period_start !== '0001-01-01T00:00:00'" :style="{ background: change_list.includes('period_start') ? '#80ffff' : '' }" class="row_span">
                {{ parseTime(form.period_start, "{y}-{m}-{d} {h}:{i}:{s}") }}
              </span>
              <span v-else style="font-size: 13px; color: #b8741a; margin-left: 15px">未设置</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('period_start')">
                <span style="color: #ccc; text-decoration: line-through" class="font_w">营业期限起</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ parseTime(old_data.period_start, "{y}-{m}-{d} {h}:{i}:{s}") }}</span>
              </div>
            </div>
            <div>
              <span :style="{ background: change_list.includes('period_end') ? '#80ffff' : '' }" style="margin-left: -15px" class="font_w">营业期限止</span>
              <span v-if="form.period_end && form.period_end !== '0001-01-01T00:00:00'" :style="{ background: change_list.includes('period_end') ? '#80ffff' : '' }" class="row_span">
                {{ parseTime(form.period_end, "{y}-{m}-{d} {h}:{i}:{s}") }}
              </span>
              <span v-else style="font-size: 13px; color: #b8741a; margin-left: 12px">未设置</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('period_end')">
                <span style="color: #ccc; text-decoration: line-through" class="font_w">营业期限止</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ parseTime(old_data.period_end, "{y}-{m}-{d} {h}:{i}:{s}") }}</span>
              </div>
            </div>
            <div>
              <span :style="{ background: change_list.includes('is_general_tax') ? '#80ffff' : '' }" style="margin-left: -38px" class="font_w">是否一般纳税人</span>
              <span :style="{ background: change_list.includes('is_general_tax') ? '#80ffff' : '' }" class="row_span">{{ form.is_general_tax }}</span>
              <span v-if="!form.is_general_tax" style="font-size: 13px; color: #b8741a">未设置</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('is_general_tax')">
                <span style="color: #ccc; text-decoration: line-through" class="font_w">是否一般纳税人</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.is_general_tax }}</span>
              </div>
            </div>
          </div>
          <div class="flex_row">
            <div class="row">
              <span :style="{ background: change_list.includes('name_type') ? '#80ffff' : '' }" class="font_w">主体属性</span>
              <span v-if="form.name_type" :style="{ background: change_list.includes('name_type') ? '#80ffff' : '' }" class="row_span">
                {{ form.name_type }}
              </span>
              <span v-else class="row_span" style="font-size: 13px; color: #b8741a">未设置</span>
              <!-- 曾用信息 -->
              <div v-if="change_list.includes('name_type')">
                <span style="color: #ccc; text-decoration: line-through" class="font_w">主体属性</span>
                <span class="row_span" style="color: #ccc; text-decoration: line-through">{{ old_data.name_type }}</span>
              </div>
            </div>
            <div></div>
            <div></div>
          </div>
          <div class="row_height">
            <div class="row" style="display: flex">
              <span :style="{ background: change_list.includes('business_license') ? '#80ffff' : '' }" class="font_w">营业执照</span>
              <div class="lince_img">
                <UploadFile id="business_license" :files="form.business_license" :max-files="9999" :disabled="true" :is-allow="false" />
                <span v-if="!form.business_license" style="font-size: 13px; color: #b8741a">未设置</span>
              </div>
            </div>
          </div>
          <div class="row_height">
            <div class="row" style="display: flex">
              <span :style="{ background: change_list.includes('qualification') ? '#80ffff' : '' }" class="font_w" style="margin-left:-45px">纳税人资质证明</span>
              <div class="lince_img">
                <UploadFile id="qualification" :files="form.qualification" :max-files="9999" :disabled="true" :is-allow="false" />
                <span v-if="!form.qualification" style="font-size: 13px; color: #b8741a">未设置</span>
              </div>
            </div>
          </div>
        </div>
        <el-divider content-position="left">其它补充信息</el-divider>
        <div class="row_height">
          <div class="row" style="display: flex">
            <span :style="{ background: change_list_file === true ? '#80ffff' : '', height: '20px' }" class="font_w">附件</span>
            <div style="margin-left: 15px">
              <UploadFile id="business_license" :files="business_license" :max-files="9999" :disabled="true" :is-allow="false" />
              <span v-if="!business_license" style="font-size: 13px; color: #b8741a">未设置</span>
            </div>
          </div>
        </div>
        <el-tabs v-trim v-model="activeName" @tab-click="handleClick">
          <el-tab-pane label="联系人信息" name="first">
            <ContactInfo ref="contact_info" :show-operate="false" />
          </el-tab-pane>
          <el-tab-pane label="收货地址" name="second">
            <ReceivAddress ref="receive_address" :show-operate="false" />
          </el-tab-pane>
        </el-tabs>
        <!-- 这里是驳回操作弹框 -->
        <el-dialog :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false" title="驳回" width="35%">
          <el-form ref="form" :model="form" :rules="rules">
            <el-row :gutter="10">
              <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                <el-form-item label="驳回原因" prop="reject_remark" label-width="100px">
                  <el-input v-trim v-model="form.reject_remark" :rows="6" type="textarea" style="width: 90%" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>

          <div slot="footer" class="dialog-footer">
            <el-button @click="visible = false">取 消</el-button>
            <el-button type="primary" @click="submit('form')">确 定</el-button>
          </div>
        </el-dialog>

        <!-- 这里客户曾用名和曾用网名的弹框 -->
        <el-dialog :title="tableTitle" :visible.sync="onceVisible" :append-to-body="true" :close-on-click-modal="false" width="35%">
          <el-table v-if="nicknameFlag" :data="nickNametableData" :row-style="rowStyle" style="width: 100%" header-cell-class-name="headerstyle" border fit stripe highlight-current-row>
            <el-table-column label="客户曾用网名" prop="history_content" align="center" />
            <el-table-column label="操作人" prop="update_user_name" align="center" />
            <el-table-column label="操作时间" prop="create_time" align="center">
              <template slot-scope="scope">
                <span v-if="scope.row.create_time !== '0001-01-01T00:00:00'">{{ parseTime(scope.row.create_time, "{y}-{m}-{d} {h}:{i}:{s}") }}</span>
              </template>
            </el-table-column>
          </el-table>
          <el-table v-else :data="shopTableData" :row-style="rowStyle" style="width: 100%" header-cell-class-name="headerstyle" border fit stripe highlight-current-row>
            <el-table-column label="店铺曾用名称" prop="history_content" align="center" />
            <el-table-column label="操作人" prop="update_user_name" align="center" />
            <el-table-column label="操作时间" prop="create_time" align="center">
              <template slot-scope="scope">
                <span v-if="scope.row.create_time !== '0001-01-01T00:00:00'">{{ parseTime(scope.row.create_time, "{y}-{m}-{d} {h}:{i}:{s}") }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-dialog>
      </div>
    </div>

    <!-- 添加信息动态组件 -->
    <!-- 添加信息动态组件 -->
    <!-- <component :is="url" :is-show-add1="!isShowAdd1" :rows="row" @closecom="closecom1" /> -->
  </div>
</template>

<script>
//
// import { parseTime } from '@/utils/index'
import ContractFile from '@/components/ContractFile'
import {
  GetSellerById, // 分销平台客户一览---详情分销客户
  RejectFXSeller // 驳回审批
  // ApprovalFXSeller, // 通过审核
  // StopFXSeller // 停用
} from '@/api/sellerListNew'
import waves from '@/directive/waves' // Waves directive
import Sticky from '@/components/Sticky'
import UploadFile from '@/components/UploadFile'
import ContactInfo from './ContactInfo'
import ReceivAddress from './ReceivAddress'
import { parseTime, amountFormat } from '@/utils/index'
export default {
  name: 'Examine',
  directives: { waves },
  components: {
    // 组件的引用
    Sticky,
    // ChooseContact,
    ContactInfo,
    ReceivAddress,
    UploadFile,
    ContractFile
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      title: '待审核',
      // 基础信息
      BASE_CDN_API: process.env.BASE_CDN_API,
      form: {
        is_invoice_info: true,
        // 营业执照图片
        business_license: '',
        qualification: '',
        // 驳回原因
        reject_remark: ''
      },
      business_license: '', // 营业执照
      // tab栏标签
      activeName: 'first',
      // 关联合同号内部的信息
      role: ['甲方', '乙方', '丙方', '丁方'],
      contract_list: [],
      changeMainContract: false, // 变更主体合同
      visible: false,
      // 曾用名和曾用网名弹框
      onceVisible: false,
      tableTitle: '客户曾用网名',
      rowStyle: { height: '40px' },
      // tableData: [{ name: '你好' }],
      nickNametableData: [],
      shopTableData: [],
      nicknameFlag: true,
      row: {},
      // seller_nickname: ''
      change_list: [],
      change_list_info: [],
      change_list_file: false,
      // 默认展示个人信息
      person: true,
      history_content_nickname: '',
      history_content_shop: '',
      showNetname: false,
      showShop: false,
      url: '',
      // 客户主体是否在黑名单中
      customer_subject_isblack: 0,
      // 客户网名是否在黑名单中
      seller_nickname_isBlack: 0,
      // 店铺名称是否存在黑名单
      seller_shop_isblack: 0,
      // 旺旺ID是否在黑名单
      wwid_isblack: 0,
      // 店铺链接是否在黑名单
      seller_shop_shop_link_isblack: 0,
      // 曾用信息
      old_data: {},
      // 商品详情的loading
      detailLoading: false,
      rules: {
        reject_remark: [{ required: true, message: '驳回原因不能为空', trigger: 'blur' }]
      }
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
    if (this.$route.query.id) {
      this.getDetail(this.$route.query.id, 0)
    }
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    parseTime,
    amountFormat,
    // 方法
    getDetail(id, offset) {
      this.detailLoading = true
      GetSellerById({
        fx_seller_id: id,
        offset
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.detailLoading = false
          this.row = res.data.res_content.info
          this.change_list = this.row.change_list

          // 判断是个人还是企业
          if (this.row.name_type === 0) {
            // 企业
            this.person = false
          } else if (this.row.name_type === 1) {
            // 个人
            this.person = true
          }
          if (this.row.audit_status === 0) {
            this.title = '草稿'
          }

          if (this.row.audit_status === 1) {
            this.title = '已审核'
          } else if (this.row.audit_status === 2) {
            this.title = '待审核'
          } else if (this.row.audit_status === 3) {
            this.title = '停用'
          }

          // 向父组件传回状态
          const statusObject = {
            audit_status: this.row.audit_status,
            is_black: this.row.is_black,
            brand_product_dimension: this.row.brand_product_dimension,
            is_audit: this.row.is_audit,
            btnPrev: res.data.res_content.enable_backforward,
            btnNext: res.data.res_content.enable_forward,
            detailId: this.row.fx_seller_id,
            record_id: this.row.record_id
          }
          this.$emit('update:detailStatus', statusObject)
          this.editRoute(this.row.fx_seller_id)

          /**
           *  基础信息
           */
          // this.form.name_type = this.row.name_type // 客户主体类型
          this.form.company_name = this.row.company_name // 客户主体
          this.form.record_id = this.row.record_id // 版本号
          this.customer_subject_isblack = this.row.customer_subject_isblack // 客户主体是否在黑名单中
          this.seller_nickname_isBlack = this.row.seller_nickname_isBlack // 客户网名是否在黑名单中
          this.seller_shop_isblack = this.row.seller_shop_isblack // 店铺名称是否在黑名单
          this.wwid_isblack = this.row.wwid_isblack //  旺旺ID是否在黑名单
          this.seller_shop_shop_link_isblack = this.row.seller_shop_shop_link_isblack // 店铺链接是否在黑名单
          this.form.seller_nickname = this.row.seller_nickname // 客户网名
          this.form.seller_shop = this.row.seller_shop // 店铺名称
          // 平台
          this.form.platform_id = this.row.platform_id
          // 渠道
          this.form.fx_customers_chanel_id = this.row.fx_customers_chanel_id
          this.form.shop_level = this.row.shop_level // 店铺等级
          this.form.wwid = this.row.wwid // 旺旺Id
          this.form.seller_shop_shop_link = this.row.seller_shop_shop_link // 店铺链接
          this.form.remark = this.row.remark // 备注

          /**
           *  合同号
           */

          this.contract_list = []
          this.row.contractInfoList.forEach(item => {
            this.contract_list.push(item)
          })

          /**
           *  开票信息
           */
          if (this.row.is_invoice_info === 1) {
            // 是否开票
            this.form.is_invoice_info = true
          } else {
            this.form.is_invoice_info = false
          }

          if (this.row.invoiceInfoList.length !== 0) {
            this.form.bank_name = this.row.invoiceInfoList[0].bank_name // 开户银行
            this.form.bank_no = this.row.invoiceInfoList[0].bank_no // 开户账号
            this.form.enterprise_phone = this.row.invoiceInfoList[0].enterprise_phone // 企业电话
            this.form.enterprise_address = this.row.invoiceInfoList[0].enterprise_address // 企业地址

            // 在这里接受开票信息改变
            if (this.row.invoiceInfoList[0].change_list) {
              this.change_list_info = this.row.invoiceInfoList[0].change_list
            }
          }

          /**
           *  主体信息
           */
          // 公司名称
          // 法人姓名
          this.form.legal_person_name = this.row.legal_person_name
          this.form.legal_person_id_card = this.row.legal_person_id_card // 身份证号 法人身份证号
          if (this.row.enterprises_type === 0) {
            // 是否境内外
            this.form.enterprises_type = '境内'
          } else if (this.row.enterprises_type === 1) {
            this.form.enterprises_type = '境外'
          }
          this.form.registration_no = this.row.registration_no // 注册号/统一社会信用代码
          this.form.registration = this.row.registration // 注册地
          this.form.period_start = this.row.period_start // 营业时间起
          this.form.period_end = this.row.period_end // 营业时间止
          // 是否是一般纳税人
          this.form.is_general_tax = this.row.is_general_tax
          if (this.form.is_general_tax === 1) {
            this.form.is_general_tax = '是'
          } else {
            this.form.is_general_tax = '否'
          }
          // 显示主体属性
          if (this.row.name_type === 0) {
            this.form.name_type = '公司'
          } else if (this.row.name_type === 1) {
            this.form.name_type = '个人'
          }
          this.form.business_license = this.row.business_license // 营业执照图片
          this.form.qualification = this.row.qualification // 纳税人资质证明

          // 回显附件
          const fileArr = []
          this.row.uploadFileList.forEach(item => {
            fileArr.push(item.file_url)
            // 接收附件数据的改变
            if (item.operation_type === 'update' || item.operation_type === 'delete' || item.operation_type === 'insert') {
              this.change_list_file = true
            }
          })
          this.business_license = fileArr.toString()

          // this.change_list_file =  this.row.uploadFileList

          // 联系人信息
          this.$refs.contact_info.tableData = this.row.contactsInfoList
          // 收货地址信息
          this.$refs.receive_address.tableData = this.row.receiverInfoList
          // 客户曾用网名
          this.nickNametableData = this.row.sellerNicknameList
          if (this.nickNametableData.length !== 0) {
            this.showNetname = true
            this.history_content_nickname = this.nickNametableData[0].history_content
          }

          // 客户曾用店铺名称
          this.shopTableData = this.row.sellerShopList
          if (this.shopTableData.length !== 0) {
            this.showShop = true
            this.history_content_shop = this.shopTableData[0].history_content
          }
          // 曾用信息
          this.old_data = this.row.old_data
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    editRoute(Id) {
      // eslint-disable-next-line one-var
      const route = Object.assign({}, this.$route),
        linkStr = 'id=' + route.query.id,
        link = this.$route.fullPath.replace(linkStr, 'id=' + Id)

      route.query = {
        backUrl: this.$route.query.backUrl,
        type: this.$route.query.type,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      // this.$store.dispatch('editVisitedViews', route)
    },

    filterTag(value, row) {
      if (value === 0) {
        return row.is_overdue === value
      }
    },

    // 点击tab栏
    handleClick(tab, event) {
      console.log(tab, event)
    },
    // 点击查看更多
    viewMore(type) {
      if (type === 'seller_nickname') {
        this.tableTitle = '客户曾用网名'
        this.onceVisible = true
        this.nicknameFlag = true
      } else if (type === 'seller_shop') {
        this.tableTitle = '店铺曾用名称'
        this.onceVisible = true
        this.nicknameFlag = false
      }
    },
    // 填写驳回原因之后点击确定
    submit() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          const params = {
            // business_id: this.$route.query.id,
            business_id: this.row.fx_seller_id,
            modular_key: 'fx_platform_customers_apply',
            remark: this.form.reject_remark,
            record_id: this.form.record_id
          }
          RejectFXSeller(params).then(res => {
            if (res.data.res_status_code === '0') {
              this.visible = false
              this.getDetail(this.$route.query.id, 0)
            } else {
              this.$message.error(res.data.res_message)
            }
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },

    // 上传附件
    uopladFile(val) {
      this.business_license = val
    },
    tableRowClassNameContract({ row, rowIndex }) {
      if (row.operation_type === 'insert' || row.operation_type === 'delete') {
        return 'active-row'
      }
    }
  }
}
</script>
<style scoped lang='scss'>
.title {
  font-size: 16px;
  font-weight: 700;
  // margin: 15px 0px;
  // margin-top: 15px;
  padding-top: 15px;
}
.flex_row {
  display: flex;
  // margin-bottom: 15000px;
  margin-top: 15px;
}
.flex_row div {
  flex: 1;
}
.flex_row1 {
  display: flex;
}
.row {
  padding-left: 40px;
}
.row_span {
  margin: 0 15px;
}

.padding-10-container.app-container {
  overflow: auto;
  & /deep/.tableStyle3 {
    max-height: 100% !important;
  }
}
.hlDetail-card-class.padding-10-container .headInfo-container {
  margin-left: -26px !important;
  margin-left: -24px !important;
}
.row_span_padding {
  padding-left: 50px;
}
.lince_img {
  // width: 120px;
  // height: 120px;
  margin-left: 18px;
}
// .lince_img img {
//   width: 100%;
//   max-height: 120px;
//   max-height: 120px;
// }
.viewMore {
  color: blue;
}
.row_height {
  margin-top: 10px;
}
.upload {
  display: none;
}
.btn {
  margin-left: 5px;
}
/deep/ .tableRowClassNameContract .active-row {
  background: #b4fdfd;
}
// /deep/ .main_body {
//   width: 86%;
//   border: 1px solid #ccc;
//   margin: 10px auto;
// }
/deep/ .main_body_content {
  padding: 8px 15px;
}
/deep/ .row_left {
  padding-left: 30px;
}
/deep/ .plateform {
  margin-left: 30px;
}
/deep/ .font_w{
  font-weight: 700;
  font-size: 16px;
}
</style>
