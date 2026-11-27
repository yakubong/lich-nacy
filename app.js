/* Embedded QRCode generator library (davidshimjs qrcodejs) */
      var QRCode;!function(){function a(a){this.mode=c.MODE_8BIT_BYTE,this.data=a,this.parsedData=[];for(var b=[],d=0,e=this.data.length;e>d;d++){var f=this.data.charCodeAt(d);f>65536?(b[0]=240|(1835008&f)>>>18,b[1]=128|(258048&f)>>>12,b[2]=128|(4032&f)>>>6,b[3]=128|63&f):f>2048?(b[0]=224|(61440&f)>>>12,b[1]=128|(4032&f)>>>6,b[2]=128|63&f):f>128?(b[0]=192|(1984&f)>>>6,b[1]=128|63&f):b[0]=f,this.parsedData=this.parsedData.concat(b)}this.parsedData.length!=this.data.length&&(this.parsedData.unshift(191),this.parsedData.unshift(187),this.parsedData.unshift(239))}function b(a,b){this.typeNumber=a,this.errorCorrectLevel=b,this.modules=null,this.moduleCount=0,this.dataCache=null,this.dataList=[]}function i(a,b){if(void 0==a.length)throw new Error(a.length+"/"+b);for(var c=0;c<a.length&&0==a[c];)c++;this.num=new Array(a.length-c+b);for(var d=0;d<a.length-c;d++)this.num[d]=a[d+c]}function j(a,b){this.totalCount=a,this.dataCount=b}function k(){this.buffer=[],this.length=0}function m(){return"undefined"!=typeof CanvasRenderingContext2D}function n(){var a=!1,b=navigator.userAgent;return/android/i.test(b)&&(a=!0,aMat=b.toString().match(/android ([0-9]\.[0-9])/i),aMat&&aMat[1]&&(a=parseFloat(aMat[1]))),a}function r(a,b){for(var c=1,e=s(a),f=0,g=l.length;g>=f;f++){var h=0;switch(b){case d.L:h=l[f][0];break;case d.M:h=l[f][1];break;case d.Q:h=l[f][2];break;case d.H:h=l[f][3]}if(h>=e)break;c++}if(c>l.length)throw new Error("Too long data");return c}function s(a){var b=encodeURI(a).toString().replace(/\%[0-9a-fA-F]{2}/g,"a");return b.length+(b.length!=a?3:0)}a.prototype={getLength:function(){return this.parsedData.length},write:function(a){for(var b=0,c=this.parsedData.length;c>b;b++)a.put(this.parsedData[b],8)}},b.prototype={addData:function(b){var c=new a(b);this.dataList.push(c),this.dataCache=null},isDark:function(a,b){if(0>a||this.moduleCount<=a||0>b||this.moduleCount<=b)throw new Error(a+","+b);return this.modules[a][b]},getModuleCount:function(){return this.moduleCount},make:function(){this.makeImpl(!1,this.getBestMaskPattern())},makeImpl:function(a,c){this.moduleCount=4*this.typeNumber+17,this.modules=new Array(this.moduleCount);for(var d=0;d<this.moduleCount;d++){this.modules[d]=new Array(this.moduleCount);for(var e=0;e<this.moduleCount;e++)this.modules[d][e]=null}this.setupPositionProbePattern(0,0),this.setupPositionProbePattern(this.moduleCount-7,0),this.setupPositionProbePattern(0,this.moduleCount-7),this.setupPositionAdjustPattern(),this.setupTimingPattern(),this.setupTypeInfo(a,c),this.typeNumber>=7&&this.setupTypeNumber(a),null==this.dataCache&&(this.dataCache=b.createData(this.typeNumber,this.errorCorrectLevel,this.dataList)),this.mapData(this.dataCache,c)},setupPositionProbePattern:function(a,b){for(var c=-1;7>=c;c++)if(!(-1>=a+c||this.moduleCount<=a+c))for(var d=-1;7>=d;d++)-1>=b+d||this.moduleCount<=b+d||(this.modules[a+c][b+d]=c>=0&&6>=c&&(0==d||6==d)||d>=0&&6>=d&&(0==c||6==c)||c>=2&&4>=c&&d>=2&&4>=d?!0:!1)},getBestMaskPattern:function(){for(var a=0,b=0,c=0;8>c;c++){this.makeImpl(!0,c);var d=f.getLostPoint(this);(0==c||a>d)&&(a=d,b=c)}return b},createMovieClip:function(a,b,c){var d=a.createEmptyMovieClip(b,c),e=1;this.make();for(var f=0;f<this.modules.length;f++)for(var g=f*e,h=0;h<this.modules[f].length;h++){var i=h*e,j=this.modules[f][h];j&&(d.beginFill(0,100),d.moveTo(i,g),d.lineTo(i+e,g),d.lineTo(i+e,g+e),d.lineTo(i,g+e),d.endFill())}return d},setupTimingPattern:function(){for(var a=8;a<this.moduleCount-8;a++)null==this.modules[a][6]&&(this.modules[a][6]=0==a%2);for(var b=8;b<this.moduleCount-8;b++)null==this.modules[6][b]&&(this.modules[6][b]=0==b%2)},setupPositionAdjustPattern:function(){for(var a=f.getPatternPosition(this.typeNumber),b=0;b<a.length;b++)for(var c=0;c<a.length;c++){var d=a[b],e=a[c];if(null==this.modules[d][e])for(var g=-2;2>=g;g++)for(var h=-2;2>=h;h++)this.modules[d+g][e+h]=-2==g||2==g||-2==h||2==h||0==g&&0==h?!0:!1}},setupTypeNumber:function(a){for(var b=f.getBCHTypeNumber(this.typeNumber),c=0;18>c;c++){var d=!a&&1==(1&b>>c);this.modules[Math.floor(c/3)][c%3+this.moduleCount-8-3]=d}for(var c=0;18>c;c++){var d=!a&&1==(1&b>>c);this.modules[c%3+this.moduleCount-8-3][Math.floor(c/3)]=d}},setupTypeInfo:function(a,b){for(var c=this.errorCorrectLevel<<3|b,d=f.getBCHTypeInfo(c),e=0;15>e;e++){var g=!a&&1==(1&d>>e);6>e?this.modules[e][8]=g:8>e?this.modules[e+1][8]=g:this.modules[this.moduleCount-15+e][8]=g}for(var e=0;15>e;e++){var g=!a&&1==(1&d>>e);8>e?this.modules[8][this.moduleCount-e-1]=g:9>e?this.modules[8][15-e-1+1]=g:this.modules[8][15-e-1]=g}this.modules[this.moduleCount-8][8]=!a},mapData:function(a,b){for(var c=-1,d=this.moduleCount-1,e=7,g=0,h=this.moduleCount-1;h>0;h-=2)for(6==h&&h--;;){for(var i=0;2>i;i++)if(null==this.modules[d][h-i]){var j=!1;g<a.length&&(j=1==(1&a[g]>>>e));var k=f.getMask(b,d,h-i);k&&(j=!j),this.modules[d][h-i]=j,e--,-1==e&&(g++,e=7)}if(d+=c,0>d||this.moduleCount<=d){d-=c,c=-c;break}}}},b.PAD0=236,b.PAD1=17,b.createData=function(a,c,d){for(var e=j.getRSBlocks(a,c),g=new k,h=0;h<d.length;h++){var i=d[h];g.put(i.mode,4),g.put(i.getLength(),f.getLengthInBits(i.mode,a)),i.write(g)}for(var l=0,h=0;h<e.length;h++)l+=e[h].dataCount;if(g.getLengthInBits()>8*l)throw new Error("code length overflow. ("+g.getLengthInBits()+">"+8*l+")");for(g.getLengthInBits()+4<=8*l&&g.put(0,4);0!=g.getLengthInBits()%8;)g.putBit(!1);for(;;){if(g.getLengthInBits()>=8*l)break;if(g.put(b.PAD0,8),g.getLengthInBits()>=8*l)break;g.put(b.PAD1,8)}return b.createBytes(g,e)},b.createBytes=function(a,b){for(var c=0,d=0,e=0,g=new Array(b.length),h=new Array(b.length),j=0;j<b.length;j++){var k=b[j].dataCount,l=b[j].totalCount-k;d=Math.max(d,k),e=Math.max(e,l),g[j]=new Array(k);for(var m=0;m<g[j].length;m++)g[j][m]=255&a.buffer[m+c];c+=k;var n=f.getErrorCorrectPolynomial(l),o=new i(g[j],n.getLength()-1),p=o.mod(n);h[j]=new Array(n.getLength()-1);for(var m=0;m<h[j].length;m++){var q=m+p.getLength()-h[j].length;h[j][m]=q>=0?p.get(q):0}}for(var r=0,m=0;m<b.length;m++)r+=b[m].totalCount;for(var s=new Array(r),t=0,m=0;d>m;m++)for(var j=0;j<b.length;j++)m<g[j].length&&(s[t++]=g[j][m]);for(var m=0;e>m;m++)for(var j=0;j<b.length;j++)m<h[j].length&&(s[t++]=h[j][m]);return s};for(var c={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},d={L:1,M:0,Q:3,H:2},e={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},f={PATTERN_POSITION_TABLE:[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],G15:1335,G18:7973,G15_MASK:21522,getBCHTypeInfo:function(a){for(var b=a<<10;f.getBCHDigit(b)-f.getBCHDigit(f.G15)>=0;)b^=f.G15<<f.getBCHDigit(b)-f.getBCHDigit(f.G15);return(a<<10|b)^f.G15_MASK},getBCHTypeNumber:function(a){for(var b=a<<12;f.getBCHDigit(b)-f.getBCHDigit(f.G18)>=0;)b^=f.G18<<f.getBCHDigit(b)-f.getBCHDigit(f.G18);return a<<12|b},getBCHDigit:function(a){for(var b=0;0!=a;)b++,a>>>=1;return b},getPatternPosition:function(a){return f.PATTERN_POSITION_TABLE[a-1]},getMask:function(a,b,c){switch(a){case e.PATTERN000:return 0==(b+c)%2;case e.PATTERN001:return 0==b%2;case e.PATTERN010:return 0==c%3;case e.PATTERN011:return 0==(b+c)%3;case e.PATTERN100:return 0==(Math.floor(b/2)+Math.floor(c/3))%2;case e.PATTERN101:return 0==b*c%2+b*c%3;case e.PATTERN110:return 0==(b*c%2+b*c%3)%2;case e.PATTERN111:return 0==(b*c%3+(b+c)%2)%2;default:throw new Error("bad maskPattern:"+a)}},getErrorCorrectPolynomial:function(a){for(var b=new i([1],0),c=0;a>c;c++)b=b.multiply(new i([1,g.gexp(c)],0));return b},getLengthInBits:function(a,b){if(b>=1&&10>b)switch(a){case c.MODE_NUMBER:return 10;case c.MODE_ALPHA_NUM:return 9;case c.MODE_8BIT_BYTE:return 8;case c.MODE_KANJI:return 8;default:throw new Error("mode:"+a)}else if(27>b)switch(a){case c.MODE_NUMBER:return 12;case c.MODE_ALPHA_NUM:return 11;case c.MODE_8BIT_BYTE:return 16;case c.MODE_KANJI:return 10;default:throw new Error("mode:"+a)}else{if(!(41>b))throw new Error("type:"+b);switch(a){case c.MODE_NUMBER:return 14;case c.MODE_ALPHA_NUM:return 13;case c.MODE_8BIT_BYTE:return 16;case c.MODE_KANJI:return 12;default:throw new Error("mode:"+a)}}},getLostPoint:function(a){for(var b=a.getModuleCount(),c=0,d=0;b>d;d++)for(var e=0;b>e;e++){for(var f=0,g=a.isDark(d,e),h=-1;1>=h;h++)if(!(0>d+h||d+h>=b))for(var i=-1;1>=i;i++)0>e+i||e+i>=b||(0!=h||0!=i)&&g==a.isDark(d+h,e+i)&&f++;f>5&&(c+=3+f-5)}for(var d=0;b-1>d;d++)for(var e=0;b-1>e;e++){var j=0;a.isDark(d,e)&&j++,a.isDark(d+1,e)&&j++,a.isDark(d,e+1)&&j++,a.isDark(d+1,e+1)&&j++,(0==j||4==j)&&(c+=3)}for(var d=0;b>d;d++)for(var e=0;b-6>e;e++)a.isDark(d,e)&&!a.isDark(d,e+1)&&a.isDark(d,e+2)&&a.isDark(d,e+3)&&a.isDark(d,e+4)&&!a.isDark(d,e+5)&&a.isDark(d,e+6)&&(c+=40);for(var e=0;b>e;e++)for(var d=0;b-6>d;d++)a.isDark(d,e)&&!a.isDark(d+1,e)&&a.isDark(d+2,e)&&a.isDark(d+3,e)&&a.isDark(d+4,e)&&!a.isDark(d+5,e)&&a.isDark(d+6,e)&&(c+=40);for(var k=0,e=0;b>e;e++)for(var d=0;b>d;d++)a.isDark(d,e)&&k++;var l=Math.abs(100*k/b/b-50)/5;return c+=10*l}},g={glog:function(a){if(1>a)throw new Error("glog("+a+")");return g.LOG_TABLE[a]},gexp:function(a){for(;0>a;)a+=255;for(;a>=256;)a-=255;return g.EXP_TABLE[a]},EXP_TABLE:new Array(256),LOG_TABLE:new Array(256)},h=0;8>h;h++)g.EXP_TABLE[h]=1<<h;for(var h=8;256>h;h++)g.EXP_TABLE[h]=g.EXP_TABLE[h-4]^g.EXP_TABLE[h-5]^g.EXP_TABLE[h-6]^g.EXP_TABLE[h-8];for(var h=0;255>h;h++)g.LOG_TABLE[g.EXP_TABLE[h]]=h;i.prototype={get:function(a){return this.num[a]},getLength:function(){return this.num.length},multiply:function(a){for(var b=new Array(this.getLength()+a.getLength()-1),c=0;c<this.getLength();c++)for(var d=0;d<a.getLength();d++)b[c+d]^=g.gexp(g.glog(this.get(c))+g.glog(a.get(d)));return new i(b,0)},mod:function(a){if(this.getLength()-a.getLength()<0)return this;for(var b=g.glog(this.get(0))-g.glog(a.get(0)),c=new Array(this.getLength()),d=0;d<this.getLength();d++)c[d]=this.get(d);for(var d=0;d<a.getLength();d++)c[d]^=g.gexp(g.glog(a.get(d))+b);return new i(c,0).mod(a)}},j.RS_BLOCK_TABLE=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],j.getRSBlocks=function(a,b){var c=j.getRsBlockTable(a,b);if(void 0==c)throw new Error("bad rs block @ typeNumber:"+a+"/errorCorrectLevel:"+b);for(var d=c.length/3,e=[],f=0;d>f;f++)for(var g=c[3*f+0],h=c[3*f+1],i=c[3*f+2],k=0;g>k;k++)e.push(new j(h,i));return e},j.getRsBlockTable=function(a,b){switch(b){case d.L:return j.RS_BLOCK_TABLE[4*(a-1)+0];case d.M:return j.RS_BLOCK_TABLE[4*(a-1)+1];case d.Q:return j.RS_BLOCK_TABLE[4*(a-1)+2];case d.H:return j.RS_BLOCK_TABLE[4*(a-1)+3];default:return void 0}},k.prototype={get:function(a){var b=Math.floor(a/8);return 1==(1&this.buffer[b]>>>7-a%8)},put:function(a,b){for(var c=0;b>c;c++)this.putBit(1==(1&a>>>b-c-1))},getLengthInBits:function(){return this.length},putBit:function(a){var b=Math.floor(this.length/8);this.buffer.length<=b&&this.buffer.push(0),a&&(this.buffer[b]|=128>>>this.length%8),this.length++}};var l=[[17,14,11,7],[32,26,20,14],[53,42,32,24],[78,62,46,34],[106,84,60,44],[134,106,74,58],[154,122,86,64],[192,152,108,84],[230,180,130,98],[271,213,151,119],[321,251,177,137],[367,287,203,155],[425,331,241,177],[458,362,258,194],[520,412,292,220],[586,450,322,250],[644,504,364,280],[718,560,394,310],[792,624,442,338],[858,666,482,382],[929,711,509,403],[1003,779,565,439],[1091,857,611,461],[1171,911,661,511],[1273,997,715,535],[1367,1059,751,593],[1465,1125,805,625],[1528,1190,868,658],[1628,1264,908,698],[1732,1370,982,742],[1840,1452,1030,790],[1952,1538,1112,842],[2068,1628,1168,898],[2188,1722,1228,958],[2303,1809,1283,983],[2431,1911,1351,1051],[2563,1989,1423,1093],[2699,2099,1499,1139],[2809,2213,1579,1219],[2953,2331,1663,1273]],o=function(){var a=function(a,b){this._el=a,this._htOption=b};return a.prototype.draw=function(a){function g(a,b){var c=document.createElementNS("http://www.w3.org/2000/svg",a);for(var d in b)b.hasOwnProperty(d)&&c.setAttribute(d,b[d]);return c}var b=this._htOption,c=this._el,d=a.getModuleCount();Math.floor(b.width/d),Math.floor(b.height/d),this.clear();var h=g("svg",{viewBox:"0 0 "+String(d)+" "+String(d),width:"100%",height:"100%",fill:b.colorLight});h.setAttributeNS("http://www.w3.org/2000/xmlns/","xmlns:xlink","http://www.w3.org/1999/xlink"),c.appendChild(h),h.appendChild(g("rect",{fill:b.colorDark,width:"1",height:"1",id:"template"}));for(var i=0;d>i;i++)for(var j=0;d>j;j++)if(a.isDark(i,j)){var k=g("use",{x:String(i),y:String(j)});k.setAttributeNS("http://www.w3.org/1999/xlink","href","#template"),h.appendChild(k)}},a.prototype.clear=function(){for(;this._el.hasChildNodes();)this._el.removeChild(this._el.lastChild)},a}(),p="svg"===document.documentElement.tagName.toLowerCase(),q=p?o:m()?function(){function a(){this._elImage.src=this._elCanvas.toDataURL("image/png"),this._elImage.style.display="block",this._elCanvas.style.display="none"}function d(a,b){var c=this;if(c._fFail=b,c._fSuccess=a,null===c._bSupportDataURI){var d=document.createElement("img"),e=function(){c._bSupportDataURI=!1,c._fFail&&_fFail.call(c)},f=function(){c._bSupportDataURI=!0,c._fSuccess&&c._fSuccess.call(c)};return d.onabort=e,d.onerror=e,d.onload=f,d.src="data:image/gif;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAXDIBKE0DHxgljNBAAO9TXL0Y4OHwAAAABJRU5ErkJggg==",void 0}c._bSupportDataURI===!0&&c._fSuccess?c._fSuccess.call(c):c._bSupportDataURI===!1&&c._fFail&&c._fFail.call(c)}if(this._android&&this._android<=2.1){var b=1/window.devicePixelRatio,c=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=function(a,d,e,f,g,h,i,j){if("nodeName"in a&&/img/i.test(a.nodeName))for(var l=arguments.length-1;l>=1;l--)arguments[l]=arguments[l]*b;else"undefined"==typeof j&&(arguments[1]*=b,arguments[2]*=b,arguments[3]*=b,arguments[4]*=b);c.apply(this,arguments)}}var e=function(a,b){this._bIsPainted=!1,this._android=n(),this._htOption=b,this._elCanvas=document.createElement("canvas"),this._elCanvas.width=b.width,this._elCanvas.height=b.height,a.appendChild(this._elCanvas),this._el=a,this._oContext=this._elCanvas.getContext("2d"),this._bIsPainted=!1,this._elImage=document.createElement("img"),this._elImage.style.display="none",this._el.appendChild(this._elImage),this._bSupportDataURI=null};return e.prototype.draw=function(a){var b=this._elImage,c=this._oContext,d=this._htOption,e=a.getModuleCount(),f=d.width/e,g=d.height/e,h=Math.round(f),i=Math.round(g);b.style.display="none",this.clear();for(var j=0;e>j;j++)for(var k=0;e>k;k++){var l=a.isDark(j,k),m=k*f,n=j*g;c.strokeStyle=l?d.colorDark:d.colorLight,c.lineWidth=1,c.fillStyle=l?d.colorDark:d.colorLight,c.fillRect(m,n,f,g),c.strokeRect(Math.floor(m)+.5,Math.floor(n)+.5,h,i),c.strokeRect(Math.ceil(m)-.5,Math.ceil(n)-.5,h,i)}this._bIsPainted=!0},e.prototype.makeImage=function(){this._bIsPainted&&d.call(this,a)},e.prototype.isPainted=function(){return this._bIsPainted},e.prototype.clear=function(){this._oContext.clearRect(0,0,this._elCanvas.width,this._elCanvas.height),this._bIsPainted=!1},e.prototype.round=function(a){return a?Math.floor(1e3*a)/1e3:a},e}():function(){var a=function(a,b){this._el=a,this._htOption=b};return a.prototype.draw=function(a){for(var b=this._htOption,c=this._el,d=a.getModuleCount(),e=Math.floor(b.width/d),f=Math.floor(b.height/d),g=['<table style="border:0;border-collapse:collapse;">'],h=0;d>h;h++){g.push("<tr>");for(var i=0;d>i;i++)g.push('<td style="border:0;border-collapse:collapse;padding:0;margin:0;width:'+e+"px;height:"+f+"px;background-color:"+(a.isDark(h,i)?b.colorDark:b.colorLight)+';"></td>');g.push("</tr>")}g.push("</table>"),c.innerHTML=g.join("");var j=c.childNodes[0],k=(b.width-j.offsetWidth)/2,l=(b.height-j.offsetHeight)/2;k>0&&l>0&&(j.style.margin=l+"px "+k+"px")},a.prototype.clear=function(){this._el.innerHTML=""},a}();QRCode=function(a,b){if(this._htOption={width:256,height:256,typeNumber:4,colorDark:"#000000",colorLight:"#ffffff",correctLevel:d.H},"string"==typeof b&&(b={text:b}),b)for(var c in b)this._htOption[c]=b[c];"string"==typeof a&&(a=document.getElementById(a)),this._android=n(),this._el=a,this._oQRCode=null,this._oDrawing=new q(this._el,this._htOption),this._htOption.text&&this.makeCode(this._htOption.text)},QRCode.prototype.makeCode=function(a){this._oQRCode=new b(r(a,this._htOption.correctLevel),this._htOption.correctLevel),this._oQRCode.addData(a),this._oQRCode.make(),this._el.title=a,this._oDrawing.draw(this._oQRCode),this.makeImage()},QRCode.prototype.makeImage=function(){"function"==typeof this._oDrawing.makeImage&&(!this._android||this._android>=3)&&this._oDrawing.makeImage()},QRCode.prototype.clear=function(){this._oDrawing.clear()},QRCode.CorrectLevel=d}();

      "use strict";
      // =====================================================================
      // Schedule model, presets and the original NA&CY sample week
      // (transcribed from the poster the user provided).
      // =====================================================================
      var DAY_NAMES = ["THỨ HAI","THỨ BA","THỨ TƯ","THỨ NĂM","THỨ SÁU","THỨ BẢY","CHỦ NHẬT"];
      var MONTHS = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
      var LS_KEY = "nacy-share-schedule-v1";

      function uid() {
        return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      }
      function esc(s) {
        return String(s == null ? "" : s)
          .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
      }
      function fmtTime(t) {
        var parts = String(t || "0:00").split(":");
        return Number(parts[0] || 0) + ":" + (parts[1] || "00");
      }
      function parseISODate(iso) {
        var p = String(iso).split("-").map(Number);
        return new Date(p[0] || 2026, (p[1] || 1) - 1, p[2] || 1);
      }
      function toISODate(date) {
        var p = function (n) { return String(n).padStart(2, "0"); };
        return date.getFullYear() + "-" + p(date.getMonth() + 1) + "-" + p(date.getDate());
      }
      function dayLabel(weekStart, dayIndex) {
        var d = parseISODate(weekStart);
        d.setDate(d.getDate() + dayIndex);
        return String(d.getDate()).padStart(2, "0") + "-" + MONTHS[d.getMonth()];
      }
      function mondayOf(iso) {
        var d = parseISODate(iso);
        var offset = (d.getDay() + 6) % 7;
        d.setDate(d.getDate() - offset);
        return toISODate(d);
      }
      function shiftWeek(weekStart, weeks) {
        var d = parseISODate(weekStart);
        d.setDate(d.getDate() + weeks * 7);
        return toISODate(d);
      }

      var ICON_PATHS = {
        qrcode: [
          "M3 3h6v6H3z", "M15 3h6v6h-6z", "M3 15h6v6H3z",
          "M5 5h2v2H5z", "M17 5h2v2h-2z", "M5 17h2v2H5z",
          "M15 15h2v2h-2z", "M19 15h2v6h-2z", "M15 19h4v2h-4z"
        ],
        flow: [
          "M14.7 4.6a1.7 1.7 0 1 0 .01 0Z",
          "M13 6.4c-.6 3.2-2.2 5.4-5 7",
          "M13 6.4c1.2 2.2 3 3.6 5.4 4.2",
          "M10.2 13 7.6 20",
          "M10.2 13l3.8 4.6"
        ],
        strength: [
          "M3.5 9.5v5", "M6.8 6.8v10.4", "M17.2 6.8v10.4", "M20.5 9.5v5", "M6.8 12h10.4"
        ],
        boxing: [
          "M8.2 20.2v-3.4", "M15.8 20.2v-3.4",
          "M6.6 16.8v-4.6a5.4 5.4 0 0 1 10.8 0v4.6", "M6.6 13.4h10.8"
        ],
        pilates: [
          "M6.7 8.6a1.7 1.7 0 1 0 .01 0Z",
          "M6.8 9.6h6.5l4.2-3.8", "M13.3 9.6 15 15", "M6.8 12.2h5"
        ],
        dance: [
          "M9.5 17.5V7l10-2.2V15",
          "M9.5 20a2.5 2.5 0 1 0 .01 0Z",
          "M19.5 17.5a2.5 2.5 0 1 0 .01 0Z"
        ],
        flame: [
          "M12 3.5c1 3-2.5 4.6-2.5 7.5a2.5 2.5 0 0 0 5 0c0-1-.5-1.8-1-2.6 2 .9 3.5 2.8 3.5 5.1a5 5 0 1 1-10 0C7 8 10.5 6.5 12 3.5Z"
        ],
        heart: [
          "M12 20.5S4 15 4 9.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.6C20 15 12 20.5 12 20.5Z"
        ],
        star: [
          "M12 3.6l2.5 5.2 5.7.7-4.2 4 1.1 5.6L12 16.4l-5.1 2.7L8 13.5l-4.2-4 5.7-.7L12 3.6Z"
        ],
        zap: ["M13 2.5 4.8 13.5H11L9.9 21.5 19 10.2h-6.4L13 2.5Z"],
        activity: ["M3 12h4l2.5-6 4 12 2.5-6H21"],
        music: [
          "M9.5 17.5V7l10-2.2V15",
          "M9.5 20a2.5 2.5 0 1 0 .01 0Z",
          "M19.5 17.5a2.5 2.5 0 1 0 .01 0Z",
          "M9.5 10l10-2.2"
        ]
      };
      var ICON_CHOICES = Object.keys(ICON_PATHS);

      var CLASS_PRESETS = [
        { name: "FLOW BB", color: "#a9c46b", icon: "flow" },
        { name: "B&T", color: "#e23b3b", icon: "strength" },
        { name: "BOXING", color: "#2ea88a", icon: "boxing" },
        { name: "PILATES MAT", color: "#4aa3d8", icon: "pilates" },
        { name: "DANCE FIT", color: "#ec5f9e", icon: "dance" },
        { name: "CRUNCH FIF", color: "#f59e0b", icon: "flame" }
      ];
      var COLOR_CHOICES = ["#a9c46b","#e23b3b","#2ea88a","#4aa3d8","#ec5f9e","#f59e0b","#8b5cf6","#64748b"];

      function presetFor(name) {
        var n = String(name || "").trim().toUpperCase();
        for (var i = 0; i < CLASS_PRESETS.length; i++) {
          if (CLASS_PRESETS[i].name.toUpperCase() === n) return CLASS_PRESETS[i];
        }
        for (var j = 0; j < CLASS_PRESETS.length; j++) {
          if (n.indexOf(CLASS_PRESETS[j].name.toUpperCase()) === 0) return CLASS_PRESETS[j];
        }
        return undefined;
      }

      function defaultDoc() {
        var slots = [
          { id: "s1", start: "07:30", end: "08:30", section: "morning" },
          { id: "s2", start: "08:30", end: "09:30", section: "morning" },
          { id: "s3", start: "09:30", end: "10:30", section: "morning" },
          { id: "s4", start: "17:00", end: "18:00", section: "evening" },
          { id: "s5", start: "18:30", end: "19:30", section: "evening" },
          { id: "s6", start: "19:45", end: "20:45", section: "evening" }
        ];
        function mk(day, slotId, name, start, end, trainer) {
          var preset = presetFor(name);
          return {
            id: uid(), day: day, slotId: slotId, name: name,
            start: start, end: end, trainer: trainer,
            color: preset ? preset.color : "#64748b",
            icon: preset ? preset.icon : "activity"
          };
        }
        var classes = [
          mk(0, "s1", "FLOW BB", "07:30", "08:30", "NA"),
          mk(0, "s2", "B&T", "08:30", "09:30", "NA"),
          mk(0, "s5", "BOXING", "18:30", "19:30", "LUCY"),
          mk(0, "s6", "FLOW BB", "19:45", "20:45", "LUCY"),
          mk(1, "s2", "BOXING", "08:30", "09:30", "LUCY"),
          mk(1, "s3", "PILATES MAT", "09:30", "10:30", "NA"),
          mk(2, "s2", "FLOW BB", "08:30", "09:30", "NA"),
          mk(2, "s3", "B&T", "09:30", "10:30", "NA"),
          mk(2, "s5", "BOXING", "18:30", "19:30", "LUCY"),
          mk(2, "s6", "FLOW BB", "19:45", "20:45", "LUCY"),
          mk(3, "s1", "FLOW BB", "07:30", "08:30", "LUCY"),
          mk(3, "s2", "PILATES MAT", "08:30", "09:30", "NA"),
          mk(4, "s2", "B&T", "08:30", "09:30", "NA"),
          mk(4, "s3", "PILATES MAT", "09:30", "10:30", "NA"),
          mk(5, "s1", "FLOW BB", "07:30", "08:30", "LUCY"),
          mk(5, "s2", "BOXING", "08:40", "09:40", "LUCY"),
          mk(5, "s4", "DANCE FIT", "16:00", "17:00", "SUSAN"),
          mk(5, "s5", "BOXING", "17:15", "18:15", "SUSAN"),
          mk(6, "s2", "BOXING", "09:00", "10:00", "LUCY"),
          mk(6, "s3", "DANCE FIT", "10:15", "11:15", "SUSAN")
        ];
        var sampleMembers = [
          "Leo Do", "Sương Trần", "Nga Ho", "Tung P", "Chị Dung pico",
          "Anna", "Le Ngoc Diep", "Hang Ngo", "Diêm Trang", "Nguyet Le",
          "Kim Dung", "Do MINH Hanh", "Minh Hằng", "Đan Hà", "Tommy",
          "Chị Loan", "Lê Thị Mỹ Hạnh", "Ngọc Anh", "Khánh Vân", "Anh Lam"
        ];
        var monKey = "2026-10-26_0";
        var sampleAttendance = {};
        sampleAttendance[monKey] = [
          { id: "m1", name: "Leo Do", classes: { "s1": true, "s2": true }, paid: true, note: "" },
          { id: "m2", name: "Sương Trần", classes: { "s1": true, "s2": true }, paid: true, note: "" },
          { id: "m3", name: "Nga Ho", classes: { "s1": true, "s2": true }, paid: true, note: "" },
          { id: "m4", name: "Tung P", classes: { "s1": true, "s2": true }, paid: true, note: "" },
          { id: "m5", name: "Chị Dung pico", classes: { "s1": true, "s2": true }, paid: true, note: "" },
          { id: "m6", name: "Anna", classes: { "s1": true }, paid: true, note: "" },
          { id: "m7", name: "Le Ngoc Diep", classes: { "s1": true }, paid: true, note: "" },
          { id: "m8", name: "Hang Ngo", classes: { "s1": true }, paid: true, note: "" },
          { id: "m9", name: "Diêm Trang", classes: { "s1": true }, paid: true, note: "" },
          { id: "m10", name: "Nguyet Le", classes: { "s1": true }, paid: true, note: "" },
          { id: "m11", name: "Kim Dung", classes: { "s1": true }, paid: true, note: "" },
          { id: "m12", name: "Do MINH Hanh", classes: { "s1": true }, paid: true, note: "" },
          { id: "m13", name: "Minh Hằng", classes: { "s1": true, "s2": true }, paid: true, note: "" },
          { id: "m14", name: "Đan Hà", classes: { "s1": true }, paid: true, note: "" },
          { id: "m15", name: "Tommy", classes: { "s1": true }, paid: true, note: "" },
          { id: "m16", name: "Chị Loan", classes: { "s1": true }, paid: true, note: "" },
          { id: "m17", name: "Lê Thị Mỹ Hạnh", classes: { "s2": true }, paid: true, note: "" },
          { id: "m18", name: "Ngọc Anh", classes: { "s2": true }, paid: false, note: "" },
          { id: "m19", name: "Khánh Vân", classes: { "s2": true }, paid: false, note: "" },
          { id: "m20", name: "Anh Lam", classes: { "s2": true }, paid: false, note: "" }
        ];

        return {
          title: "LỚP GROUP NA&CY",
          address: "SỐ 7 ĐƯỜNG B6, PHƯỜNG BẢY HIỀN, TÂN BÌNH",
          phone: "096 785 2754",
          phoneNote: "Leona",
          weekStart: "2026-10-26",
          slots: slots,
          classes: classes,
          qr: {
            enabled: true,
            url: "https://zalo.me/0967852754",
            title: "QUÉT MÃ ĐĂNG KÝ",
            subtitle: "Zalo / Tư vấn",
            position: "footer"
          },
          savedMembers: sampleMembers,
          attendance: sampleAttendance
        };
      }

      function normalizeDoc(raw) {
        if (typeof raw !== "object" || raw === null) return null;
        if (typeof raw.title !== "string" || typeof raw.weekStart !== "string" ||
            !Array.isArray(raw.slots) || !Array.isArray(raw.classes)) return null;
        var fb = defaultDoc();
        var rawQr = raw.qr && typeof raw.qr === "object" ? raw.qr : {};
        return {
          title: raw.title,
          address: typeof raw.address === "string" ? raw.address : fb.address,
          phone: typeof raw.phone === "string" ? raw.phone : fb.phone,
          phoneNote: typeof raw.phoneNote === "string" ? raw.phoneNote : fb.phoneNote,
          weekStart: mondayOf(raw.weekStart),
          slots: raw.slots,
          classes: raw.classes,
          qr: {
            enabled: rawQr.enabled !== undefined ? !!rawQr.enabled : fb.qr.enabled,
            url: typeof rawQr.url === "string" ? rawQr.url : fb.qr.url,
            title: typeof rawQr.title === "string" ? rawQr.title : fb.qr.title,
            subtitle: typeof rawQr.subtitle === "string" ? rawQr.subtitle : fb.qr.subtitle,
            position: rawQr.position === "header" ? "header" : "footer"
          },
          savedMembers: Array.isArray(raw.savedMembers) && raw.savedMembers.length > 0 ? raw.savedMembers : fb.savedMembers,
          attendance: raw.attendance && typeof raw.attendance === "object" ? raw.attendance : fb.attendance
        };
      }
      // =====================================================================
      // State + local persistence (this browser only)
      // =====================================================================
      var doc = null;
      var saveTimer = null;
      var noticeTimer = null;

      var posterEl = document.getElementById("poster");
      var scaleOuter = document.getElementById("scaleOuter");
      var scaleInner = document.getElementById("scaleInner");
      var saveLabelEl = document.getElementById("saveLabel");
      var weekDateEl = document.getElementById("weekDate");
      var noticeEl = document.getElementById("notice");
      var ghostEl = document.getElementById("ghost");
      var modalRoot = document.getElementById("modalRoot");

      var PUBLIC_SHARE_BASE = "https://yakubong.github.io/lich-nacy/";
      var loadedFromShare = false;

      function utf8ToBase64Url(str) {
        var bytes = new TextEncoder().encode(str);
        var bin = "";
        for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
        return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      }

      function base64UrlToUtf8(b64) {
        var s = String(b64 || "").trim().replace(/-/g, "+").replace(/_/g, "/");
        while (s.length % 4) s += "=";
        var bin = atob(s);
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new TextDecoder().decode(bytes);
      }

      function encodeSharePayload(d, includeAttendance) {
        var obj = {
          v: 1,
          w: d.weekStart,
          t: d.title,
          a: d.address,
          p: d.phone,
          pn: d.phoneNote || "",
          q: d.qr ? [d.qr.enabled ? 1 : 0, d.qr.url || "", d.qr.title || "", d.qr.subtitle || "", d.qr.position === "header" ? 1 : 0] : null,
          sl: d.slots.map(function (s) { return [s.id, s.start, s.end, s.section === "evening" ? 1 : 0]; }),
          cl: d.classes.map(function (c) {
            var pr = presetFor(c.name);
            var row = [c.day, c.slotId, c.name, c.start, c.end, c.trainer || ""];
            if (!pr || pr.color !== c.color || pr.icon !== c.icon) {
              row.push(c.color || "#64748b", c.icon || "activity");
            }
            return row;
          })
        };
        if (includeAttendance) {
          obj.at = d.attendance || {};
          obj.mb = d.members || [];
        }
        return utf8ToBase64Url(JSON.stringify(obj));
      }

      function decodeSharePayload(rawInput, fallbackLocalDoc) {
        var raw = String(rawInput || "").trim();
        if (!raw) return null;
        var token = raw;
        var mUrl = raw.match(/(?:[#?&])s=([A-Za-z0-9\-_]+)/);
        if (mUrl) token = mUrl[1];
        else if (/^NACY1:/i.test(raw)) token = raw.replace(/^NACY1:/i, "").trim();

        var parsed = null;
        try {
          if (token.charAt(0) === "{") {
            parsed = JSON.parse(token);
          } else {
            parsed = JSON.parse(base64UrlToUtf8(token));
          }
        } catch (e) {
          return null;
        }
        if (!parsed || typeof parsed !== "object") return null;

        // Compact format v1
        var expanded = null;
        if (parsed.v === 1 && Array.isArray(parsed.sl) && Array.isArray(parsed.cl)) {
          var slots = parsed.sl.map(function (r) {
            return { id: String(r[0]), start: String(r[1]), end: String(r[2]), section: r[3] ? "evening" : "morning" };
          });
          var classes = parsed.cl.map(function (r) {
            var name = String(r[2] || "");
            var pr = presetFor(name);
            return {
              id: uid(),
              day: Number(r[0]) || 0,
              slotId: String(r[1] || (slots[0] ? slots[0].id : "s1")),
              name: name,
              start: String(r[3] || "07:30"),
              end: String(r[4] || "08:30"),
              trainer: String(r[5] || ""),
              color: r[6] ? String(r[6]) : (pr ? pr.color : "#64748b"),
              icon: r[7] ? String(r[7]) : (pr ? pr.icon : "activity")
            };
          });
          var qr = parsed.q ? {
            enabled: !!parsed.q[0],
            url: String(parsed.q[1] || ""),
            title: String(parsed.q[2] || "QUÉT MÃ ĐĂNG KÝ"),
            subtitle: String(parsed.q[3] || "Zalo / Tư vấn"),
            position: parsed.q[4] ? "header" : "footer"
          } : undefined;
          expanded = {
            version: 1,
            title: parsed.t || "LỚP GROUP NA&CY",
            address: parsed.a || "",
            phone: parsed.p || "",
            phoneNote: parsed.pn || "",
            weekStart: parsed.w || "2026-10-26",
            slots: slots,
            classes: classes,
            qr: qr,
            attendance: parsed.at ? parsed.at : (fallbackLocalDoc ? fallbackLocalDoc.attendance : {}),
            members: Array.isArray(parsed.mb) ? parsed.mb : (fallbackLocalDoc ? fallbackLocalDoc.members : [])
          };
        } else {
          expanded = parsed;
        }
        return normalizeDoc(expanded);
      }

      function isGoogleSitesEmbed() {
        try {
          var h = (window.location && window.location.hostname) || "";
          return h.indexOf("googleusercontent.com") !== -1 || h.indexOf("gstatic.com") !== -1 || window.self !== window.top;
        } catch (e) {
          return true;
        }
      }

      function getShareBaseUrl() {
        try {
          if (window.location && (window.location.protocol === "https:" || window.location.protocol === "http:")) {
            var h = window.location.hostname || "";
            if (h.indexOf("googleusercontent.com") === -1 && h.indexOf("gstatic.com") === -1) {
              return window.location.origin + window.location.pathname;
            }
          }
        } catch (e) {}
        return "";
      }

      function downloadCanvasPng(canvas, dlName, successMsg, done) {
        var inEmbed = isGoogleSitesEmbed();
        function showEmbedFallback(dataUrl) {
          modalShell("Ảnh PNG đã sẵn sàng",
            '<div style="display:flex; flex-direction:column; gap:10px; align-items:center;">' +
            '<p style="margin:0; font-size:13px; color:#475569; text-align:center;">Nếu trình duyệt không tự tải file về, hãy nhấn nút <b>Tải ảnh xuống</b> bên dưới hoặc nhấn chuột phải (giữ ảnh trên điện thoại) → <b>Lưu hình ảnh</b>.</p>' +
            '<img src="' + dataUrl + '" alt="Poster PNG" style="max-width:100%; max-height:420px; border-radius:8px; border:1px solid #cbd5e1; box-shadow:0 4px 12px rgba(0,0,0,0.15);" />' +
            '<div style="display:flex; gap:8px; width:100%; justify-content:flex-end;">' +
            '<button type="button" class="btn btn-ghost" id="btnPngPrevClose">Đóng</button>' +
            '<a class="btn btn-primary" href="' + dataUrl + '" download="' + esc(dlName) + '" style="text-decoration:none; background:#0284c7; color:#fff;">⬇ Tải ảnh xuống</a>' +
            '</div></div>');
          var closeBtn = document.getElementById("btnPngPrevClose");
          if (closeBtn) closeBtn.addEventListener("click", closeModal);
        }
        try {
          var dataUrl = canvas.toDataURL("image/png");
          if (canvas.toBlob) {
            canvas.toBlob(function (blob) {
              if (blob) {
                var u = URL.createObjectURL(blob);
                var a = document.createElement("a");
                a.href = u;
                a.download = dlName;
                document.body.appendChild(a);
                a.click();
                a.remove();
                window.setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
              }
              if (inEmbed) showEmbedFallback(dataUrl);
              showNotice(successMsg);
              if (done) done();
            }, "image/png");
          } else {
            var a2 = document.createElement("a");
            a2.href = dataUrl;
            a2.download = dlName;
            document.body.appendChild(a2);
            a2.click();
            a2.remove();
            if (inEmbed) showEmbedFallback(dataUrl);
            showNotice(successMsg);
            if (done) done();
          }
        } catch (err) {
          showNotice("Không xuất được ảnh PNG: " + (err.message || err));
          if (done) done();
        }
      }

      function copyTextSafe(text, onDone) {
        function fallback() {
          try {
            var ta = document.createElement("textarea");
            ta.value = text;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.focus();
            ta.select();
            var ok = document.execCommand("copy");
            document.body.removeChild(ta);
            if (onDone) onDone(!!ok);
          } catch (e) {
            if (onDone) onDone(false);
          }
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            if (onDone) onDone(true);
          }).catch(fallback);
        } else {
          fallback();
        }
      }

      function openShareModal() {
        var baseUrl = getShareBaseUrl();
        var hasDirectLink = !!baseUrl;
        var linkBlock = hasDirectLink
          ? ('<label class="flabel" for="shareLinkOut" style="margin-bottom:4px;">Link chia sẻ trực tiếp (gửi Zalo / Messenger):</label>' +
            '<div style="display:flex; gap:6px; margin-bottom:10px;">' +
            '<input id="shareLinkOut" type="text" class="finput" readonly style="font-family:monospace; font-size:12px; background:#fff;" />' +
            '<button type="button" class="btn btn-primary" id="btnCopyShareLink" style="background:#0f766e; white-space:nowrap; padding:8px 14px;">📋 Chép link</button></div>')
          : "";

        var codeBtnStyle = hasDirectLink
          ? 'class="btn btn-soft" style="white-space:nowrap; padding:8px 14px; border:1px solid #cbd5e1;"'
          : 'class="btn btn-primary" style="background:#0f766e; white-space:nowrap; padding:8px 14px;"';

        var html =
          '<div style="display:flex; flex-direction:column; gap:14px;">' +
          '<div style="background:#f0fdfa; border:1px solid #99f6e4; border-radius:10px; padding:12px 14px;">' +
          '<div style="font-weight:800; font-size:14px; color:#0f766e; margin-bottom:6px;">📤 Gửi lịch hiện tại cho người khác</div>' +
          '<p style="margin:0 0 10px; font-size:12.5px; color:#334155; line-height:1.45;">' +
          (hasDirectLink
            ? 'Người nhận mở link sẽ thấy ngay đúng bộ lịch bạn vừa xếp, và có thể tự chỉnh sửa hoặc xuất ảnh PNG riêng trên máy họ mà không ảnh hưởng lịch của bạn.'
            : 'Sao chép mã chia sẻ bên dưới gửi qua Zalo / Messenger. Người nhận mở trang web này, bấm <b>🔗 Chia sẻ lịch</b> rồi dán mã vào là hiện ngay đúng lịch bạn vừa xếp!') +
          '</p>' +
          '<label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-size:13px; font-weight:600; color:#1e293b; margin-bottom:10px;">' +
          '<input type="checkbox" id="shareIncludeAtt" style="width:16px; height:16px; accent-color:#0f766e;" />' +
          '<span>Kèm cả danh sách Điểm danh &amp; Thu tiền</span></label>' +
          linkBlock +
          '<label class="flabel" for="shareCodeOut" style="margin-bottom:4px;">' + (hasDirectLink ? 'Hoặc mã chia sẻ gọn (dán trực tiếp trong Google Sites):' : 'Mã chia sẻ lịch (gửi Zalo / Messenger):') + '</label>' +
          '<div style="display:flex; gap:6px;">' +
          '<input id="shareCodeOut" type="text" class="finput" readonly style="font-family:monospace; font-size:12px; background:#fff;" />' +
          '<button type="button" id="btnCopyShareCode" ' + codeBtnStyle + '>📋 Chép mã</button></div>' +
          '</div>' +
          '<div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px 14px;">' +
          '<div style="font-weight:800; font-size:14px; color:#1e293b; margin-bottom:6px;">📥 Mở lịch từ link hoặc mã người khác gửi</div>' +
          '<textarea id="shareImportInput" class="finput" style="min-height:66px; font-family:monospace; font-size:12px; resize:vertical; margin-bottom:8px;" placeholder="Dán mã NACY1:... hoặc link chia sẻ vào đây"></textarea>' +
          '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">' +
          '<span id="shareImportErr" style="font-size:12px; color:#dc2626; font-weight:600;"></span>' +
          '<button type="button" class="btn btn-primary" id="btnLoadShared" style="background:#2563eb; white-space:nowrap;">📥 Nạp lịch lên poster</button></div>' +
          '</div>' +
          '<div class="right-actions"><button type="button" class="btn btn-ghost" id="btnShareClose">Đóng</button></div>' +
          '</div>';

        modalShell("Chia sẻ & Nhận lịch tập", html);

        var cbAtt = document.getElementById("shareIncludeAtt");
        var linkOut = document.getElementById("shareLinkOut");
        var codeOut = document.getElementById("shareCodeOut");
        var importInput = document.getElementById("shareImportInput");
        var importErr = document.getElementById("shareImportErr");

        function refreshShareStrings() {
          var token = encodeSharePayload(doc, cbAtt.checked);
          if (linkOut) linkOut.value = baseUrl + "#s=" + token;
          codeOut.value = "NACY1:" + token;
        }
        refreshShareStrings();
        cbAtt.addEventListener("change", refreshShareStrings);

        var btnCopyLink = document.getElementById("btnCopyShareLink");
        if (btnCopyLink && linkOut) {
          btnCopyLink.addEventListener("click", function () {
            var btn = this;
            copyTextSafe(linkOut.value, function (ok) {
              btn.textContent = ok ? "✓ Đã chép!" : "Chọn & Ctrl+C";
              if (!ok) { linkOut.focus(); linkOut.select(); }
              window.setTimeout(function () { btn.textContent = "📋 Chép link"; }, 2200);
            });
          });
        }

        document.getElementById("btnCopyShareCode").addEventListener("click", function () {
          var btn = this;
          copyTextSafe(codeOut.value, function (ok) {
            btn.textContent = ok ? "✓ Đã chép!" : "Chọn & Ctrl+C";
            if (!ok) { codeOut.focus(); codeOut.select(); }
            window.setTimeout(function () { btn.textContent = "📋 Chép mã"; }, 2200);
          });
        });

        document.getElementById("btnLoadShared").addEventListener("click", function () {
          var val = importInput.value.trim();
          if (!val) {
            importErr.textContent = "Hãy dán link hoặc mã chia sẻ vào ô trên.";
            return;
          }
          var decoded = decodeSharePayload(val, doc);
          if (!decoded) {
            importErr.textContent = "Link hoặc mã chia sẻ không hợp lệ. Vui lòng kiểm tra lại.";
            return;
          }
          doc = decoded;
          render();
          scheduleSave();
          closeModal();
          showNotice("✅ Đã nạp lịch được chia sẻ (" + doc.classes.length + " lớp) thành công!");
        });

        document.getElementById("btnShareClose").addEventListener("click", closeModal);
      }

      function loadInitial() {
        try {
          var hash = window.location.hash || "";
          var search = window.location.search || "";
          var mHash = hash.match(/(?:^|[#&])s=([A-Za-z0-9\-_]+)/);
          var mQuery = search.match(/(?:^|[?&])s=([A-Za-z0-9\-_]+)/);
          var sharedToken = mHash ? mHash[1] : (mQuery ? mQuery[1] : null);
          if (sharedToken) {
            var localFallback = null;
            try {
              var rawLoc = window.localStorage.getItem(LS_KEY);
              if (rawLoc) localFallback = normalizeDoc(JSON.parse(rawLoc));
            } catch (e2) {}
            var decoded = decodeSharePayload(sharedToken, localFallback);
            if (decoded) {
              loadedFromShare = true;
              return decoded;
            }
          }
        } catch (e) { /* ignore invalid share link */ }
        try {
          var raw = window.localStorage.getItem(LS_KEY);
          if (raw) {
            var parsed = normalizeDoc(JSON.parse(raw));
            if (parsed) return parsed;
          }
        } catch (e) { /* storage unavailable: fall back to sample */ }
        return defaultDoc();
      }

      function scheduleSave() {
        saveLabelEl.textContent = "Đang lưu…";
        if (saveTimer) window.clearTimeout(saveTimer);
        saveTimer = window.setTimeout(function () {
          try {
            window.localStorage.setItem(LS_KEY, JSON.stringify(doc));
            saveLabelEl.textContent = "Đã lưu trên trình duyệt này";
          } catch (e) {
            saveLabelEl.textContent = "Trình duyệt không cho lưu — hãy xuất ảnh PNG để giữ lịch";
          }
        }, 500);
      }

      function showNotice(msg) {
        noticeEl.textContent = msg;
        noticeEl.hidden = false;
        if (noticeTimer) window.clearTimeout(noticeTimer);
        noticeTimer = window.setTimeout(function () { noticeEl.hidden = true; }, 4000);
      }

      function updateDoc(mutator) {
        mutator(doc);
        if (loadedFromShare) {
          loadedFromShare = false;
          try {
            if (window.location.hash && window.location.hash.indexOf("s=") !== -1 && window.history && window.history.replaceState) {
              window.history.replaceState(null, "", window.location.pathname + window.location.search);
            }
          } catch (e) {}
        }
        render();
        scheduleSave();
      }

      // =====================================================================
      // QR Code helpers
      // =====================================================================
      function cleanUrl(u) {
        return String(u || "").trim();
      }

      function renderQrInto(el, text, size) {
        if (!el) return;
        el.innerHTML = "";
        var val = cleanUrl(text);
        if (!val) {
          el.classList.add("placeholder");
          el.innerHTML = iconSVG("qrcode", Math.round((size || 60) * 0.52), 2) +
            '<span style="font-size:9px; font-weight:700; display:block; text-align:center; line-height:1; margin-top:2px;">+ Tạo QR</span>';
          return null;
        }
        el.classList.remove("placeholder");
        try {
          return new QRCode(el, {
            text: val,
            width: size || 120,
            height: size || 120,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.M
          });
        } catch (err) {
          el.classList.add("placeholder");
          el.innerHTML = '<span style="font-size:10px; color:#ef4444; font-weight:700; text-align:center;">Lỗi QR</span>';
          return null;
        }
      }

      function drawQrDirect(ctx, text, x, y, size, pad, darkColor, lightColor) {
        var val = cleanUrl(text);
        if (!val) return false;
        try {
          var temp = document.createElement("div");
          var qr = new QRCode(temp, {
            text: val,
            width: 100,
            height: 100,
            colorDark: darkColor || "#000000",
            colorLight: lightColor || "#ffffff",
            correctLevel: QRCode.CorrectLevel.M
          });
          var model = qr._oQRCode;
          if (!model) return false;
          var count = model.getModuleCount();
          var quiet = pad !== undefined ? pad : 2;
          var total = count + quiet * 2;
          var cellSize = size / total;

          ctx.fillStyle = lightColor || "#ffffff";
          ctx.fillRect(x, y, size, size);

          ctx.fillStyle = darkColor || "#000000";
          for (var r = 0; r < count; r++) {
            for (var c = 0; c < count; c++) {
              if (model.isDark(r, c)) {
                var mx = x + (c + quiet) * cellSize;
                var my = y + (r + quiet) * cellSize;
                ctx.fillRect(mx, my, cellSize + 0.12, cellSize + 0.12);
              }
            }
          }
          return true;
        } catch (e) {
          return false;
        }
      }

      function downloadSingleQr(url, title, subtitle) {
        var val = cleanUrl(url);
        if (!val) {
          showNotice("Vui lòng nhập link trước khi tải ảnh mã QR.");
          return;
        }
        try {
          var W = 512, H = 580;
          var cv = document.createElement("canvas");
          cv.width = W; cv.height = H;
          var c = cv.getContext("2d");
          if (!c) throw new Error("no context");

          c.fillStyle = "#0a3590";
          rr(c, 0, 0, W, H, 24);
          c.fill();

          c.fillStyle = "#ffffff";
          c.textAlign = "center";
          c.font = '800 24px "Be Vietnam Pro", system-ui, sans-serif';
          c.fillText(title || "QUÉT MÃ ĐĂNG KÝ", W / 2, 48);

          var qrCardSize = 400;
          var qrCardX = (W - qrCardSize) / 2;
          var qrCardY = 74;
          c.fillStyle = "#ffffff";
          rr(c, qrCardX, qrCardY, qrCardSize, qrCardSize, 16);
          c.fill();

          drawQrDirect(c, val, qrCardX + 16, qrCardY + 16, qrCardSize - 32, 2);

          c.fillStyle = "#93c5fd";
          c.font = '600 16px "Be Vietnam Pro", system-ui, sans-serif';
          c.fillText(subtitle || val, W / 2, 510);
          c.fillStyle = "rgba(255,255,255,0.7)";
          c.font = '500 13px "Be Vietnam Pro", system-ui, sans-serif';
          c.fillText("Group NA&CY Schedule", W / 2, 542);

          if (cv.toBlob) {
            cv.toBlob(function (blob) {
              if (!blob) return;
              var u = URL.createObjectURL(blob);
              var a = document.createElement("a");
              a.href = u;
              a.download = "ma-qr-group-nacy.png";
              document.body.appendChild(a);
              a.click();
              a.remove();
              window.setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
              showNotice("Đã tải ảnh mã QR thành công!");
            }, "image/png");
          }
        } catch (e) {
          showNotice("Không tạo được ảnh mã QR: " + e.message);
        }
      }


      // =====================================================================
      // Rendering
      // =====================================================================
      function iconSVG(icon, size, strokeWidth) {
        var paths = ICON_PATHS[icon] || ICON_PATHS.activity;
        var out = '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="' + (strokeWidth || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
        for (var i = 0; i < paths.length; i++) out += '<path d="' + paths[i] + '"/>';
        return out + "</svg>";
      }

      function chipHTML(cls, dimmed) {
        return '<div class="chip' + (dimmed ? " dimmed" : "") + '">' +
          '<div class="chip-icon" style="background-color:' + esc(cls.color) + '">' + iconSVG(cls.icon, 23, 2) + "</div>" +
          '<div class="chip-name"><span>' + esc(cls.name) + "</span></div></div>";
      }

      function buildRows(slots) {
        var rows = [];
        var last = null;
        slots.forEach(function (slot) {
          if (last === "morning" && slot.section === "evening") rows.push({ type: "divider" });
          rows.push({ type: "slot", slot: slot });
          last = slot.section;
        });
        return rows;
      }

      function render() {
        weekDateEl.value = doc.weekStart;
        var byCell = {};
        doc.classes.forEach(function (c) {
          var key = c.day + ":" + c.slotId;
          if (!(key in byCell)) byCell[key] = c;
        });

        var html = "";
        // Header
        var headerRightHTML = "";
        if (doc.qr && doc.qr.enabled && doc.qr.position === "header") {
          headerRightHTML =
            '<div class="header-qr-wrap">' +
            '<div class="qr-box header-qr" id="headerQr" role="button" tabindex="0" title="Nhấn để sửa mã QR">' +
            '<div class="qr-thumb" id="headerQrThumb"></div>' +
            '<div class="qr-text">' +
            '<div class="qr-title">' + esc(doc.qr.title || "QUÉT MÃ") + '</div>' +
            '<div class="qr-sub">' + esc(doc.qr.subtitle || "Zalo / Tư vấn") + '</div>' +
            '</div></div></div>';
        } else {
          headerRightHTML =
            '<div class="h-icon-r">' + iconSVG("flow", 56, 1.7) + iconSVG("strength", 62, 1.7) + "</div>";
        }
        html += '<div class="poster-header">' +
          '<div class="h-icon-l">' + iconSVG("strength", 62, 1.7) + "</div>" +
          headerRightHTML +
          '<button type="button" class="poster-title" id="posterTitle" aria-label="Tiêu đề poster: ' + esc(doc.title) + '. Nhấn để sửa thông tin poster.">' + esc(doc.title) + "</button></div>";

        // Grid
        html += '<div class="poster-grid">';
        html += '<div style="height:38px"></div>';
        for (var d0 = 0; d0 < 7; d0++) {
          html += '<div class="date-cell">' + esc(dayLabel(doc.weekStart, d0)) + "</div>";
        }
        html += '<div style="height:44px"></div>';
        for (var d1 = 0; d1 < 7; d1++) {
          html += '<div class="day-cell">' + esc(DAY_NAMES[d1]) + "</div>";
        }
        buildRows(doc.slots).forEach(function (row, ri) {
          if (row.type === "divider") {
            html += '<div class="divider-row">LỚP TỐI / EVENING CLASSES</div>';
            return;
          }
          var slot = row.slot;
          var isRowEmpty = true;
          for (var checkD = 0; checkD < 7; checkD++) {
            if (byCell[checkD + ":" + slot.id]) {
              isRowEmpty = false;
              break;
            }
          }
          html += '<div class="time-cell' + (isRowEmpty ? " row-empty" : "") + '"><span>' + esc(fmtTime(slot.start)) + "</span><span>" + esc(fmtTime(slot.end)) + "</span></div>";
          for (var d = 0; d < 7; d++) {
            var key = d + ":" + slot.id;
            var cls = byCell[key];
            var cellClass = "cell" + (!cls ? " empty" : "") + (isRowEmpty ? " row-empty" : "");
            html += '<div class="' + cellClass + '" data-cell="' + esc(key) + '">';
            if (cls) {
              html += '<div class="card" role="button" tabindex="0" draggable="true" data-class-id="' + esc(cls.id) + '"' +
                ' aria-label="Lớp ' + esc(cls.name) + ", " + esc(fmtTime(cls.start)) + " đến " + esc(fmtTime(cls.end)) + ", huấn luyện viên " + esc(cls.trainer) + '. Nhấn để sửa, kéo để đổi ô.">' +
                chipHTML(cls, dragState && dragState.active && dragState.id === cls.id) +
                '<p class="card-time">' + esc(fmtTime(cls.start)) + " - " + esc(fmtTime(cls.end)) + "</p>" +
                '<p class="card-trainer">' + esc(cls.trainer) + "</p></div>";
            } else {
              html += '<button type="button" class="add-btn" data-add-day="' + d + '" data-add-slot="' + esc(slot.id) + '"' +
                ' aria-label="Thêm lớp vào ' + esc(DAY_NAMES[d]) + ", " + esc(fmtTime(slot.start)) + " đến " + esc(fmtTime(slot.end)) + '">' +
                '<span class="plus">+</span><span class="lbl">Thêm lớp</span></button>';
            }
            html += "</div>";
          }
        });
        html += "</div>";

        // Footer
        var footerQrHTML = "";
        if (doc.qr && doc.qr.enabled && doc.qr.position === "footer") {
          footerQrHTML =
            '<div class="qr-box footer-qr" id="footerQr" role="button" tabindex="0" title="Nhấn để sửa mã QR">' +
            '<div class="qr-thumb" id="footerQrThumb"></div>' +
            '<div class="qr-text">' +
            '<div class="qr-title">' + esc(doc.qr.title || "QUÉT MÃ ĐĂNG KÝ") + '</div>' +
            '<div class="qr-sub">' + esc(doc.qr.subtitle || "Zalo / Tư vấn") + '</div>' +
            '</div></div>';
        }
        html += '<div class="poster-footer">' +
          '<button type="button" class="footer-btn footer-addr" id="footerAddr" aria-label="Địa chỉ: ' + esc(doc.address) + '. Nhấn để sửa.">ĐỊA CHỈ: ' + esc(doc.address) + "</button>" +
          '<button type="button" class="footer-btn footer-phone" id="footerPhone" aria-label="Số điện thoại: ' + esc(doc.phone) + '. Nhấn để sửa.">SĐT: ' + esc(doc.phone) + (doc.phoneNote ? " (" + esc(doc.phoneNote) + ")" : "") + "</button>" +
          footerQrHTML +
          "</div>";

        posterEl.innerHTML = html;
        wirePoster();
        updateScale();
      }

      function updateScale() {
        var w = scaleOuter.clientWidth;
        if (!w) return;
        var scale = Math.min(w / 1280, 1.15);
        scaleInner.style.transform = "scale(" + scale + ")";
        scaleOuter.style.height = (posterEl.offsetHeight * scale) + "px";
      }
      window.addEventListener("resize", updateScale);
      if (typeof ResizeObserver !== "undefined" && scaleOuter) {
        try {
          new ResizeObserver(updateScale).observe(scaleOuter);
        } catch (e) {}
      }

      function wirePoster() {
        document.getElementById("posterTitle").addEventListener("click", openInfo);
        document.getElementById("footerAddr").addEventListener("click", openInfo);
        document.getElementById("footerPhone").addEventListener("click", openInfo);

        if (doc.qr && doc.qr.enabled) {
          if (doc.qr.position === "footer") {
            var fQr = document.getElementById("footerQr");
            var fThumb = document.getElementById("footerQrThumb");
            if (fQr) fQr.addEventListener("click", openQrModal);
            if (fThumb) renderQrInto(fThumb, doc.qr.url, 58);
          } else if (doc.qr.position === "header") {
            var hQr = document.getElementById("headerQr");
            var hThumb = document.getElementById("headerQrThumb");
            if (hQr) hQr.addEventListener("click", openQrModal);
            if (hThumb) renderQrInto(hThumb, doc.qr.url, 58);
          }
        }

        var addBtns = posterEl.querySelectorAll("[data-add-day]");
        Array.prototype.forEach.call(addBtns, function (btn) {
          btn.addEventListener("click", function () {
            var slot = findSlot(btn.getAttribute("data-add-slot"));
            if (slot) openAdd(Number(btn.getAttribute("data-add-day")), slot);
          });
        });

        var cards = posterEl.querySelectorAll("[data-class-id]");
        Array.prototype.forEach.call(cards, function (card) {
          var id = card.getAttribute("data-class-id");
          card.addEventListener("pointerdown", function (e) {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            var cls = findClass(id);
            if (cls) beginDrag(cls, e.clientX, e.clientY);
          });
          card.addEventListener("mousedown", function (e) {
            if (e.button !== 0) return;
            var cls = findClass(id);
            if (cls) beginDrag(cls, e.clientX, e.clientY);
          });
          card.addEventListener("touchstart", function (e) {
            var t = e.touches[0];
            var cls = findClass(id);
            if (t && cls) beginDrag(cls, t.clientX, t.clientY);
          }, { passive: true });
          card.addEventListener("dragstart", function (e) {
            var cls = findClass(id);
            if (!cls) return;
            try {
              e.dataTransfer.effectAllowed = "move";
              e.dataTransfer.setData("text/plain", cls.id);
            } catch (err) { /* ref is enough */ }
            onHtmlDragStart(cls);
          });
          card.addEventListener("dragend", onHtmlDragEnd);
          card.addEventListener("click", function () {
            var cls = findClass(id);
            if (cls) onCardClick(cls);
          });
          card.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              var cls = findClass(id);
              if (cls) onCardClick(cls);
            }
          });
        });

        var cells = posterEl.querySelectorAll("[data-cell]");
        Array.prototype.forEach.call(cells, function (cell) {
          var key = cell.getAttribute("data-cell");
          cell.addEventListener("dragover", function (e) {
            e.preventDefault();
            onCellDragOver(key);
          });
          cell.addEventListener("drop", function (e) {
            e.preventDefault();
            onCellDrop(key);
          });
        });
      }

      function findClass(id) {
        for (var i = 0; i < doc.classes.length; i++) if (doc.classes[i].id === id) return doc.classes[i];
        return null;
      }
      function findSlot(id) {
        for (var i = 0; i < doc.slots.length; i++) if (doc.slots[i].id === id) return doc.slots[i];
        return null;
      }

      // =====================================================================
      // Drag & drop (pointer based: mouse + touch, plus HTML5 fallback)
      // =====================================================================
      var dragState = null; // {id, startX, startY, active, cell}
      var suppressClick = false;
      var hoverKey = null;
      var htmlDragId = null;

      function setHover(key) {
        if (hoverKey === key) return;
        if (hoverKey) {
          var prev = posterEl.querySelector('[data-cell="' + hoverKey + '"]');
          if (prev) prev.classList.remove("hover");
        }
        hoverKey = key;
        if (key) {
          var el = posterEl.querySelector('[data-cell="' + key + '"]');
          if (el) el.classList.add("hover");
        }
        // Cập nhật xem trước giờ trên thẻ ma khi kéo qua khung giờ khác
        if (dragState && dragState.active) {
          var ghostMeta = ghostEl.querySelector(".ghost-meta");
          var dragCls = findClass(dragState.id);
          if (ghostMeta && dragCls) {
            var slotId = key ? key.split(":")[1] : dragState.cell.split(":")[1];
            var previewSlot = findSlot(slotId);
            if (previewSlot) {
              ghostMeta.textContent = fmtTime(previewSlot.start) + " - " + fmtTime(previewSlot.end) + " • " + dragCls.trainer;
            }
          }
        }
      }

      function showGhost(cls, x, y) {
        ghostEl.innerHTML = '<div class="ghost-box">' + chipHTML(cls, false) +
          '<p class="ghost-meta">' + esc(fmtTime(cls.start)) + " - " + esc(fmtTime(cls.end)) + " • " + esc(cls.trainer) + "</p></div>";
        ghostEl.style.left = x + "px";
        ghostEl.style.top = y + "px";
        ghostEl.hidden = false;
        var card = posterEl.querySelector('[data-class-id="' + cls.id + '"]');
        if (card) card.classList.add("dimmed");
      }
      function moveGhost(x, y) {
        ghostEl.style.left = x + "px";
        ghostEl.style.top = y + "px";
      }
      function hideGhost() {
        ghostEl.hidden = true;
        ghostEl.innerHTML = "";
        var dim = posterEl.querySelector(".card.dimmed");
        if (dim) dim.classList.remove("dimmed");
      }

      function performMove(id, day, slotId) {
        updateDoc(function (d) {
          var cls = null, occupant = null, i;
          for (i = 0; i < d.classes.length; i++) if (d.classes[i].id === id) cls = d.classes[i];
          if (!cls || (cls.day === day && cls.slotId === slotId)) return;
          for (i = 0; i < d.classes.length; i++) {
            var c = d.classes[i];
            if (c.id !== id && c.day === day && c.slotId === slotId) occupant = c;
          }
          var oldDay = cls.day, oldSlot = cls.slotId;
          cls.day = day; cls.slotId = slotId;

          // Tự động cập nhật giờ hiển thị của lớp theo khung giờ mới
          var targetSlot = null, sourceSlot = null;
          for (i = 0; i < d.slots.length; i++) {
            if (d.slots[i].id === slotId) targetSlot = d.slots[i];
            if (d.slots[i].id === oldSlot) sourceSlot = d.slots[i];
          }
          if (targetSlot) {
            cls.start = targetSlot.start;
            cls.end = targetSlot.end;
          }
          if (occupant) {
            occupant.day = oldDay;
            occupant.slotId = oldSlot;
            if (sourceSlot) {
              occupant.start = sourceSlot.start;
              occupant.end = sourceSlot.end;
            }
          }
        });
      }

      function cellKeyAt(x, y) {
        var el = document.elementFromPoint(x, y);
        var cell = el && el.closest ? el.closest("[data-cell]") : null;
        return cell ? cell.getAttribute("data-cell") : null;
      }

      function handleDragMove(x, y, prevent) {
        var d = dragState;
        if (!d) return;
        if (!d.active) {
          if (Math.hypot(x - d.startX, y - d.startY) < 9) return;
          d.active = true;
          var cls = findClass(d.id);
          if (cls) showGhost(cls, x, y);
        } else {
          prevent();
          moveGhost(x, y);
        }
        setHover(cellKeyAt(x, y));
      }

      function handleDragUp(x, y) {
        var d = dragState;
        dragState = null;
        if (!d) { setHover(null); hideGhost(); return; }
        var upCell = cellKeyAt(x, y);
        var dropped = d.active || (upCell !== null && upCell !== d.cell);
        if (dropped) {
          suppressClick = true;
          window.setTimeout(function () { suppressClick = false; }, 80);
          var key = hoverKey || upCell;
          if (key) {
            var parts = key.split(":");
            if (parts[1]) performMove(d.id, Number(parts[0]), parts[1]);
          }
        }
        setHover(null);
        hideGhost();
      }

      window.addEventListener("pointermove", function (e) {
        handleDragMove(e.clientX, e.clientY, function () { e.preventDefault(); });
      }, { passive: false });
      window.addEventListener("pointerup", function (e) { handleDragUp(e.clientX, e.clientY); });
      window.addEventListener("pointercancel", function (e) { handleDragUp(e.clientX, e.clientY); });
      window.addEventListener("mousemove", function (e) {
        handleDragMove(e.clientX, e.clientY, function () { e.preventDefault(); });
      });
      window.addEventListener("mouseup", function (e) { handleDragUp(e.clientX, e.clientY); });
      window.addEventListener("touchmove", function (e) {
        var t = e.touches[0];
        if (t) handleDragMove(t.clientX, t.clientY, function () { e.preventDefault(); });
      }, { passive: false });
      window.addEventListener("touchend", function (e) {
        var t = e.changedTouches[0];
        if (t) handleDragUp(t.clientX, t.clientY);
      });
      window.addEventListener("touchcancel", function (e) {
        var t = e.changedTouches[0];
        if (t) handleDragUp(t.clientX, t.clientY);
      });

      function beginDrag(cls, x, y) {
        dragState = { id: cls.id, startX: x, startY: y, active: false, cell: cls.day + ":" + cls.slotId };
      }

      function onHtmlDragStart(cls) {
        htmlDragId = cls.id;
        dragState = null;
        hideGhost();
      }
      function onHtmlDragEnd() {
        htmlDragId = null;
        setHover(null);
      }
      function onCellDragOver(key) {
        if (!htmlDragId) return;
        setHover(key);
      }
      function onCellDrop(key) {
        var id = htmlDragId;
        htmlDragId = null;
        setHover(null);
        if (!id) return;
        var parts = key.split(":");
        if (parts[1]) performMove(id, Number(parts[0]), parts[1]);
      }

      function onCardClick(cls) {
        if (suppressClick) return;
        openClassEditor({ draft: JSON.parse(JSON.stringify(cls)), isNew: false });
      }
      // =====================================================================
      // Modals
      // =====================================================================
      function closeModal() { modalRoot.innerHTML = ""; }

      function modalShell(title, bodyHTML) {
        modalRoot.innerHTML =
          '<div class="modal-backdrop no-print" id="modalBackdrop">' +
          '<div class="modal" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
          '<div class="modal-head"><h2>' + esc(title) + "</h2>" +
          '<button type="button" class="modal-close" id="modalClose" aria-label="Đóng">×</button></div>' +
          '<div class="modal-body">' + bodyHTML + "</div></div></div>";
        document.getElementById("modalClose").addEventListener("click", closeModal);
        document.getElementById("modalBackdrop").addEventListener("click", function (e) {
          if (e.target === this) closeModal();
        });
      }

      function openAdd(day, slot) {
        var preset = CLASS_PRESETS[0];
        openClassEditor({
          isNew: true,
          draft: {
            id: uid(), day: day, slotId: slot.id,
            name: preset.name, trainer: "NA",
            start: slot.start, end: slot.end,
            color: preset.color, icon: preset.icon
          }
        });
      }

      function openClassEditor(opts) {
        var draft = opts.draft, isNew = opts.isNew;
        var st = {
          name: draft.name, trainer: draft.trainer, day: draft.day, slotId: draft.slotId,
          start: draft.start, end: draft.end, color: draft.color, icon: draft.icon,
          confirmDelete: false
        };

        var nameSet = {}, trainerSet = { "NA": 1, "LUCY": 1, "SUSAN": 1 };
        CLASS_PRESETS.forEach(function (p) { nameSet[p.name] = 1; });
        doc.classes.forEach(function (c) {
          nameSet[c.name] = 1;
          if (c.trainer) trainerSet[c.trainer] = 1;
        });

        var dayOptions = DAY_NAMES.map(function (n, d) {
          return '<option value="' + d + '">' + esc(n) + " (" + esc(dayLabel(doc.weekStart, d)) + ")</option>";
        }).join("");
        var slotOptions = doc.slots.map(function (s) {
          return '<option value="' + esc(s.id) + '">' + esc(fmtTime(s.start)) + " - " + esc(fmtTime(s.end)) + (s.section === "evening" ? " (tối)" : " (sáng)") + "</option>";
        }).join("");
        var presetBtns = CLASS_PRESETS.map(function (p) {
          return '<button type="button" class="preset-btn" data-preset="' + esc(p.name) + '">' +
            '<span class="preset-dot" style="background-color:' + esc(p.color) + '">' + iconSVG(p.icon, 15, 2) + "</span>" + esc(p.name) + "</button>";
        }).join("");
        var swatches = COLOR_CHOICES.map(function (c) {
          return '<button type="button" class="swatch" data-color="' + c + '" style="background-color:' + c + '" aria-label="Chọn màu ' + c + '"></button>';
        }).join("");
        var iconBtns = ICON_CHOICES.map(function (ic) {
          return '<button type="button" class="icon-btn" data-icon="' + ic + '" aria-label="Chọn biểu tượng ' + ic + '">' + iconSVG(ic, 22, 2) + "</button>";
        }).join("");

        var body =
          '<div class="preview-box"><p class="pv-title">Xem trước</p><div class="pv-card" id="pvCard"></div></div>' +
          '<div class="field"><label class="flabel" for="fName">Tên lớp</label>' +
          '<input id="fName" class="finput" list="nameOptions" placeholder="VD: FLOW BB" />' +
          '<datalist id="nameOptions">' + Object.keys(nameSet).map(function (n) { return "<option value=\"" + esc(n) + "\">"; }).join("") + "</datalist>" +
          '<div class="preset-row">' + presetBtns + "</div></div>" +
          '<div class="field"><label class="flabel" for="fTrainer">Huấn luyện viên</label>' +
          '<input id="fTrainer" class="finput" list="trainerOptions" placeholder="VD: NA" />' +
          '<datalist id="trainerOptions">' + Object.keys(trainerSet).map(function (n) { return "<option value=\"" + esc(n) + "\">"; }).join("") + "</datalist></div>" +
          '<div class="field"><div class="grid2">' +
          '<div class="field"><label class="flabel" for="fDay">Thứ</label><select id="fDay" class="finput">' + dayOptions + "</select></div>" +
          '<div class="field"><label class="flabel" for="fSlot">Khung giờ</label><select id="fSlot" class="finput">' + slotOptions + "</select></div>" +
          '<div class="field"><label class="flabel" for="fStart">Giờ bắt đầu hiển thị</label><input id="fStart" type="time" class="finput" /></div>' +
          '<div class="field"><label class="flabel" for="fEnd">Giờ kết thúc hiển thị</label><input id="fEnd" type="time" class="finput" /></div>' +
          "</div></div>" +
          '<div id="occWarn"></div>' +
          '<div class="field"><span class="flabel">Màu thẻ</span><div class="swatch-row">' + swatches +
          '<input type="color" class="color-input" id="fColorCustom" aria-label="Màu tùy chỉnh" /></div></div>' +
          '<div class="field"><span class="flabel">Biểu tượng</span><div class="icon-row">' + iconBtns + "</div></div>" +
          '<div class="modal-actions">' +
          (isNew ? "" : '<button type="button" class="btn btn-del" id="btnDelete">Xóa lớp</button>' +
                          '<button type="button" class="btn btn-soft" id="btnDuplicate">Nhân bản</button>') +
          '<div class="spacer"></div>' +
          '<button type="button" class="btn btn-ghost" id="btnCancel">Hủy</button>' +
          '<button type="button" class="btn btn-primary" id="btnSaveClass">Lưu lớp</button></div>';

        modalShell(isNew ? "Thêm lớp mới" : "Sửa lớp", body);

        var fName = document.getElementById("fName");
        var fTrainer = document.getElementById("fTrainer");
        var fDay = document.getElementById("fDay");
        var fSlot = document.getElementById("fSlot");
        var fStart = document.getElementById("fStart");
        var fEnd = document.getElementById("fEnd");
        var fColorCustom = document.getElementById("fColorCustom");
        var pvCard = document.getElementById("pvCard");
        var occWarn = document.getElementById("occWarn");
        var btnSave = document.getElementById("btnSaveClass");

        fName.value = st.name; fTrainer.value = st.trainer;
        fDay.value = String(st.day); fSlot.value = st.slotId;
        fStart.value = st.start; fEnd.value = st.end;
        fColorCustom.value = st.color;

        function occupant() {
          for (var i = 0; i < doc.classes.length; i++) {
            var c = doc.classes[i];
            if (c.id !== draft.id && c.day === st.day && c.slotId === st.slotId) return c;
          }
          return null;
        }

        function refresh() {
          var preview = { name: st.name || "TÊN LỚP", trainer: st.trainer, color: st.color, icon: st.icon };
          pvCard.innerHTML = chipHTML(preview, false) +
            '<p class="pv-time">' + esc(fmtTime(st.start)) + " - " + esc(fmtTime(st.end)) + "</p>" +
            '<p class="pv-trainer">' + esc(st.trainer) + "</p>";
          var occ = occupant();
          var blocked = isNew && !!occ;
          if (occ) {
            occWarn.innerHTML = '<p class="warn ' + (blocked ? "block" : "swap") + '">' +
              (blocked
                ? "Ô này đã có lớp " + esc(occ.name) + " (" + esc(occ.trainer) + "). Hãy chọn ô trống khác."
                : "Ô đích đang có lớp " + esc(occ.name) + " (" + esc(occ.trainer) + ") — lưu sẽ hoán đổi vị trí hai lớp.") +
              "</p>";
          } else {
            occWarn.innerHTML = "";
          }
          btnSave.disabled = blocked || !st.name.trim() || !st.start || !st.end;
          Array.prototype.forEach.call(modalRoot.querySelectorAll(".swatch"), function (b) {
            b.classList.toggle("sel", b.getAttribute("data-color") === st.color);
          });
          Array.prototype.forEach.call(modalRoot.querySelectorAll(".icon-btn"), function (b) {
            b.classList.toggle("sel", b.getAttribute("data-icon") === st.icon);
          });
        }

        fName.addEventListener("input", function () { st.name = fName.value; refresh(); });
        fTrainer.addEventListener("input", function () { st.trainer = fTrainer.value; refresh(); });
        fDay.addEventListener("change", function () { st.day = Number(fDay.value); refresh(); });
        fSlot.addEventListener("change", function () {
          st.slotId = fSlot.value;
          var newSlot = findSlot(fSlot.value);
          if (newSlot) {
            st.start = newSlot.start;
            st.end = newSlot.end;
            fStart.value = st.start;
            fEnd.value = st.end;
          }
          refresh();
        });
        fStart.addEventListener("input", function () { st.start = fStart.value; refresh(); });
        fEnd.addEventListener("input", function () { st.end = fEnd.value; refresh(); });
        fColorCustom.addEventListener("input", function () { st.color = fColorCustom.value; refresh(); });

        Array.prototype.forEach.call(modalRoot.querySelectorAll("[data-preset]"), function (btn) {
          btn.addEventListener("click", function () {
            var p = presetFor(btn.getAttribute("data-preset"));
            st.name = btn.getAttribute("data-preset");
            fName.value = st.name;
            if (p) { st.color = p.color; st.icon = p.icon; fColorCustom.value = p.color; }
            refresh();
          });
        });
        Array.prototype.forEach.call(modalRoot.querySelectorAll("[data-color]"), function (btn) {
          btn.addEventListener("click", function () {
            st.color = btn.getAttribute("data-color");
            fColorCustom.value = st.color;
            refresh();
          });
        });
        Array.prototype.forEach.call(modalRoot.querySelectorAll("[data-icon]"), function (btn) {
          btn.addEventListener("click", function () { st.icon = btn.getAttribute("data-icon"); refresh(); });
        });

        document.getElementById("btnCancel").addEventListener("click", closeModal);
        btnSave.addEventListener("click", function () {
          saveClass({
            id: draft.id, day: st.day, slotId: st.slotId,
            name: st.name.trim(), trainer: st.trainer.trim(),
            start: st.start, end: st.end, color: st.color, icon: st.icon
          });
        });
        if (!isNew) {
          var btnDelete = document.getElementById("btnDelete");
          btnDelete.addEventListener("click", function () {
            if (st.confirmDelete) { deleteClass(draft.id); }
            else {
              st.confirmDelete = true;
              btnDelete.textContent = "Nhấn lại để xóa";
              btnDelete.classList.add("confirm");
            }
          });
          document.getElementById("btnDuplicate").addEventListener("click", function () {
            var cls = findClass(draft.id);
            if (cls) duplicateClass(cls);
          });
        }
        refresh();
      }

      function saveClass(saved) {
        updateDoc(function (d) {
          var exists = false, orig = null, occupant = null, i;
          for (i = 0; i < d.classes.length; i++) {
            if (d.classes[i].id === saved.id) { exists = true; orig = d.classes[i]; }
          }
          for (i = 0; i < d.classes.length; i++) {
            var c = d.classes[i];
            if (c.id !== saved.id && c.day === saved.day && c.slotId === saved.slotId) occupant = c;
          }
          if (exists) { for (var k in saved) { if (k.charAt(0) !== "_") orig[k] = saved[k]; } }
          else d.classes.push(saved);
          if (occupant && orig) {
            // orig already overwritten above; swap needs pre-save position,
            // which saveClass captured before mutation via origPos below.
          }
          if (occupant && saved._origDay !== undefined) {
            occupant.day = saved._origDay;
            occupant.slotId = saved._origSlotId;
            var origSlot = null;
            for (i = 0; i < d.slots.length; i++) {
              if (d.slots[i].id === saved._origSlotId) origSlot = d.slots[i];
            }
            if (origSlot) {
              occupant.start = origSlot.start;
              occupant.end = origSlot.end;
            }
          }
        });
        closeModal();
      }

      // Wrapper that records the original position before saveClass mutates.
      var _saveClassRaw = saveClass;
      saveClass = function (saved) {
        var orig = findClass(saved.id);
        if (orig) { saved._origDay = orig.day; saved._origSlotId = orig.slotId; }
        _saveClassRaw(saved);
        delete saved._origDay; delete saved._origSlotId;
      };

      function deleteClass(id) {
        updateDoc(function (d) {
          d.classes = d.classes.filter(function (c) { return c.id !== id; });
        });
        closeModal();
      }

      function duplicateClass(cls) {
        var cells = [];
        doc.slots.forEach(function (s) {
          for (var day = 0; day < 7; day++) cells.push({ day: day, slotId: s.id });
        });
        var occupied = {};
        doc.classes.forEach(function (c) { occupied[c.day + ":" + c.slotId] = 1; });
        var startIdx = -1;
        cells.forEach(function (c, i) {
          if (c.day === cls.day && c.slotId === cls.slotId) startIdx = i;
        });
        var target = null;
        for (var i = 1; i <= cells.length; i++) {
          var cand = cells[(startIdx + i) % cells.length];
          if (cand && !occupied[cand.day + ":" + cand.slotId]) { target = cand; break; }
        }
        if (!target) {
          closeModal();
          showNotice("Không còn ô trống để nhân bản lớp này.");
          return;
        }
        var copy = JSON.parse(JSON.stringify(cls));
        copy.id = uid(); copy.day = target.day; copy.slotId = target.slotId;
        var targetSlot = findSlot(target.slotId);
        if (targetSlot) {
          copy.start = targetSlot.start;
          copy.end = targetSlot.end;
        }
        updateDoc(function (d) { d.classes.push(copy); });
        closeModal();
        showNotice("Đã nhân bản lớp " + cls.name + " sang ô trống kế tiếp.");
      }

      function openSlots() {
        var slots = doc.slots.map(function (s) {
          return { id: s.id, start: s.start, end: s.end, section: s.section };
        });
        var confirmId = null;

        function countFor(slotId) {
          return doc.classes.filter(function (c) { return c.slotId === slotId; }).length;
        }

        function draw() {
          var cards = slots.map(function (s, i) {
            var n = countFor(s.id);
            var confirming = confirmId === s.id;
            return '<div class="slot-card" data-slot-card="' + esc(s.id) + '"><div class="row">' +
              '<div class="w-time"><label class="flabel" for="ss-' + esc(s.id) + '">Bắt đầu</label>' +
              '<input id="ss-' + esc(s.id) + '" type="time" class="finput" data-role="start" value="' + esc(s.start) + '" /></div>' +
              '<div class="w-time"><label class="flabel" for="se-' + esc(s.id) + '">Kết thúc</label>' +
              '<input id="se-' + esc(s.id) + '" type="time" class="finput" data-role="end" value="' + esc(s.end) + '" /></div>' +
              '<div class="w-sec"><label class="flabel" for="sc-' + esc(s.id) + '">Buổi</label>' +
              '<select id="sc-' + esc(s.id) + '" class="finput" data-role="section">' +
              '<option value="morning"' + (s.section === "morning" ? " selected" : "") + '>Sáng</option>' +
              '<option value="evening"' + (s.section === "evening" ? " selected" : "") + '>Tối</option></select></div>' +
              '<div class="slot-tools">' +
              '<button type="button" class="icon-tool" data-act="up" aria-label="Đưa khung ' + esc(fmtTime(s.start)) + ' lên trên">↑</button>' +
              '<button type="button" class="icon-tool" data-act="down" aria-label="Đưa khung ' + esc(fmtTime(s.start)) + ' xuống dưới">↓</button>' +
              '<button type="button" class="del-tool' + (confirming ? " confirm" : "") + '" data-act="del" aria-label="Xóa khung giờ ' + esc(fmtTime(s.start)) + ' đến ' + esc(fmtTime(s.end)) + '">' + (confirming ? "Xóa cả lớp?" : "Xóa") + "</button>" +
              "</div></div>" +
              (n > 0 ? '<p class="slot-note">Đang có ' + n + " lớp trong khung này." + (confirming ? " Xóa khung sẽ xóa cả các lớp đó." : "") + "</p>" : "") +
              "</div>";
          }).join("");
          modalShell("Cài đặt khung giờ",
            '<p class="hint-text">Đây là các hàng giờ cố định của poster. Lớp học chỉ nằm trong các khung này; giờ hiển thị chi tiết của từng lớp sửa riêng trong form lớp.</p>' +
            '<div id="slotList">' + cards + "</div>" +
            '<button type="button" class="add-slot-btn" id="btnAddSlot">+ Thêm khung giờ</button>' +
            '<div class="right-actions">' +
            '<button type="button" class="btn btn-ghost" id="btnSlotsCancel">Hủy</button>' +
            '<button type="button" class="btn btn-primary" id="btnSlotsSave">Lưu khung giờ</button></div>');
          wire();
        }

        function wire() {
          Array.prototype.forEach.call(modalRoot.querySelectorAll("[data-slot-card]"), function (card) {
            var id = card.getAttribute("data-slot-card");
            var slot = null;
            slots.forEach(function (s) { if (s.id === id) slot = s; });
            if (!slot) return;
            card.querySelector('[data-role="start"]').addEventListener("input", function () {
              slot.start = this.value;
              // keep delete aria/counts fresh without full redraw
            });
            card.querySelector('[data-role="end"]').addEventListener("input", function () { slot.end = this.value; });
            card.querySelector('[data-role="section"]').addEventListener("change", function () { slot.section = this.value; });
            card.querySelector('[data-act="up"]').addEventListener("click", function () {
              var idx = slots.indexOf(slot);
              if (idx > 0) { slots.splice(idx, 1); slots.splice(idx - 1, 0, slot); draw(); }
            });
            card.querySelector('[data-act="down"]').addEventListener("click", function () {
              var idx = slots.indexOf(slot);
              if (idx >= 0 && idx < slots.length - 1) { slots.splice(idx, 1); slots.splice(idx + 1, 0, slot); draw(); }
            });
            card.querySelector('[data-act="del"]').addEventListener("click", function () {
              if (countFor(id) === 0 || confirmId === id) {
                slots = slots.filter(function (x) { return x.id !== id; });
                confirmId = null;
                draw();
              } else {
                confirmId = id;
                draw();
              }
            });
          });
          document.getElementById("btnAddSlot").addEventListener("click", function () {
            slots.push({ id: uid(), start: "12:00", end: "13:00", section: "morning" });
            draw();
          });
          document.getElementById("btnSlotsCancel").addEventListener("click", closeModal);
          document.getElementById("btnSlotsSave").addEventListener("click", function () {
            var finalSlots = slots;
            updateDoc(function (d) {
              var ids = {};
              var slotMap = {};
              finalSlots.forEach(function (s) { ids[s.id] = 1; slotMap[s.id] = s; });
              d.slots = finalSlots;
              d.classes = d.classes.filter(function (c) { return ids[c.slotId]; });
              d.classes.forEach(function (c) {
                var s = slotMap[c.slotId];
                if (s) { c.start = s.start; c.end = s.end; }
              });
            });
            closeModal();
          });
        }
        draw();
      }

      function openInfo() {
        var curQrUrl = (doc.qr && doc.qr.url) ? doc.qr.url : "";
        var body =
          '<div class="field"><label class="flabel" for="iTitle">Tiêu đề</label>' +
          '<input id="iTitle" class="finput" value="' + esc(doc.title) + '" /></div>' +
          '<div class="field"><label class="flabel" for="iAddress">Địa chỉ (chân poster)</label>' +
          '<input id="iAddress" class="finput" value="' + esc(doc.address) + '" /></div>' +
          '<div class="field"><div style="display:grid; grid-template-columns: 1fr 130px; gap:12px;">' +
          '<div><label class="flabel" for="iPhone">Số điện thoại</label>' +
          '<input id="iPhone" class="finput" inputmode="tel" value="' + esc(doc.phone) + '" /></div>' +
          '<div><label class="flabel" for="iPhoneNote">Tên liên hệ</label>' +
          '<input id="iPhoneNote" class="finput" placeholder="VD: Leona" value="' + esc(doc.phoneNote) + '" /></div>' +
          "</div></div>" +
          '<div class="field"><div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:4px;">' +
          '<label class="flabel" for="iQrUrl" style="margin:0;">Link mã QR poster</label>' +
          '<button type="button" class="btn btn-ghost" id="btnInfoOpenQr" style="padding:2px 8px; font-size:12px; color:#0284c7;">⚙ Cài đặt chi tiết QR</button></div>' +
          '<input id="iQrUrl" class="finput" placeholder="VD: https://zalo.me/0967852754 hoặc link Facebook/Web..." value="' + esc(curQrUrl) + '" />' +
          '</div>' +
          '<div class="right-actions">' +
          '<button type="button" class="btn btn-ghost" id="btnInfoCancel">Hủy</button>' +
          '<button type="button" class="btn btn-primary" id="btnInfoSave">Lưu thông tin</button></div>';
        modalShell("Thông tin poster", body);
        var iTitle = document.getElementById("iTitle");
        var iQrUrl = document.getElementById("iQrUrl");
        var btnSave = document.getElementById("btnInfoSave");
        iTitle.addEventListener("input", function () { btnSave.disabled = !iTitle.value.trim(); });
        document.getElementById("btnInfoCancel").addEventListener("click", closeModal);
        document.getElementById("btnInfoOpenQr").addEventListener("click", function () {
          closeModal();
          openQrModal();
        });
        btnSave.addEventListener("click", function () {
          var title = iTitle.value.trim();
          var address = document.getElementById("iAddress").value.trim();
          var phone = document.getElementById("iPhone").value.trim();
          var phoneNote = document.getElementById("iPhoneNote").value.trim();
          var qrUrl = iQrUrl.value.trim();
          updateDoc(function (d) {
            d.title = title; d.address = address; d.phone = phone; d.phoneNote = phoneNote;
            if (!d.qr) d.qr = defaultDoc().qr;
            d.qr.url = qrUrl;
          });
          closeModal();
        });
      }

      function openQrModal() {
        var qr = doc.qr || defaultDoc().qr;
        var st = {
          enabled: qr.enabled !== false,
          url: qr.url || "",
          title: qr.title || "QUÉT MÃ ĐĂNG KÝ",
          subtitle: qr.subtitle || "Zalo / Tư vấn",
          position: qr.position === "header" ? "header" : "footer"
        };

        var body =
          '<div class="preview-box"><p class="pv-title">Xem trước mã QR trên poster</p>' +
          '<div style="display:flex; justify-content:center;">' +
          '<div class="qr-box" style="cursor:default; background:rgba(10,53,144,0.95); padding:8px 12px; max-width:320px; width:100%;">' +
          '<div class="qr-thumb" id="pvQrThumb" style="width:64px; height:64px;"></div>' +
          '<div class="qr-text" style="margin-left:6px;">' +
          '<div class="qr-title" id="pvQrTitle" style="font-size:14px;">' + esc(st.title) + '</div>' +
          '<div class="qr-sub" id="pvQrSub" style="font-size:12px;">' + esc(st.subtitle) + '</div>' +
          '</div></div></div></div>' +
          '<div class="field"><label class="flabel" for="qrUrlInput">Link / Nội dung mã QR</label>' +
          '<input id="qrUrlInput" class="finput" placeholder="VD: https://zalo.me/0967852754 hoặc link Facebook, web..." value="' + esc(st.url) + '" />' +
          '<div class="preset-row">' +
          '<button type="button" class="preset-btn" id="btnQrZaloPhone">📱 Zalo theo SĐT</button>' +
          '<button type="button" class="preset-btn" id="btnQrFb">🌐 Facebook</button>' +
          '<button type="button" class="preset-btn" id="btnQrForm">📝 Form đăng ký</button>' +
          '<button type="button" class="preset-btn" id="btnQrClear">✕ Xóa link</button>' +
          '</div></div>' +
          '<div class="grid2">' +
          '<div class="field"><label class="flabel" for="qrTitleInput">Tiêu đề (dòng 1)</label>' +
          '<input id="qrTitleInput" class="finput" placeholder="VD: QUÉT MÃ ĐĂNG KÝ" value="' + esc(st.title) + '" /></div>' +
          '<div class="field"><label class="flabel" for="qrSubInput">Ghi chú (dòng 2)</label>' +
          '<input id="qrSubInput" class="finput" placeholder="VD: Zalo / Tư vấn" value="' + esc(st.subtitle) + '" /></div>' +
          '</div>' +
          '<div class="grid2" style="margin-top:12px;">' +
          '<div class="field"><label class="flabel" for="qrPosSelect">Vị trí hiển thị</label>' +
          '<select id="qrPosSelect" class="finput">' +
          '<option value="footer"' + (st.position === "footer" ? " selected" : "") + '>Chân poster - Bên phải (Khuyên dùng)</option>' +
          '<option value="header"' + (st.position === "header" ? " selected" : "") + '>Góc tiêu đề - Bên phải</option>' +
          '</select></div>' +
          '<div class="field"><span class="flabel">Trạng thái</span>' +
          '<label style="display:flex; align-items:center; gap:8px; height:42px; cursor:pointer; font-size:14px; font-weight:600;">' +
          '<input type="checkbox" id="qrEnableToggle" style="width:18px; height:18px; cursor:pointer;"' + (st.enabled ? " checked" : "") + ' />' +
          'Hiển thị mã QR trên poster</label></div>' +
          '</div>' +
          '<div style="margin:12px 0 16px; padding:10px 14px; background:#f1f5f9; border-radius:8px; display:flex; align-items:center; justify-content:space-between; gap:12px;">' +
          '<span style="font-size:13px; color:#475569; font-weight:500;">Cần ảnh mã QR độc lập để in hoặc đăng bài riêng?</span>' +
          '<button type="button" class="btn btn-soft" id="btnSingleQr" style="font-size:13px; white-space:nowrap;">Tải ảnh QR riêng</button>' +
          '</div>' +
          '<div class="right-actions">' +
          '<button type="button" class="btn btn-ghost" id="btnQrCancel">Hủy</button>' +
          '<button type="button" class="btn btn-primary" id="btnQrSave">Lưu mã QR</button>' +
          '</div>';

        modalShell("Cài đặt mã QR poster", body);

        var urlInput = document.getElementById("qrUrlInput");
        var titleInput = document.getElementById("qrTitleInput");
        var subInput = document.getElementById("qrSubInput");
        var posSelect = document.getElementById("qrPosSelect");
        var enableToggle = document.getElementById("qrEnableToggle");
        var pvThumb = document.getElementById("pvQrThumb");
        var pvTitle = document.getElementById("pvQrTitle");
        var pvSub = document.getElementById("pvQrSub");

        function refreshPreview() {
          pvTitle.textContent = st.title || "QUÉT MÃ ĐĂNG KÝ";
          pvSub.textContent = st.subtitle || (st.url ? "Quét để mở liên kết" : "Nhập link để tạo mã");
          renderQrInto(pvThumb, st.url, 64);
        }

        urlInput.addEventListener("input", function () { st.url = urlInput.value.trim(); refreshPreview(); });
        titleInput.addEventListener("input", function () { st.title = titleInput.value.trim(); refreshPreview(); });
        subInput.addEventListener("input", function () { st.subtitle = subInput.value.trim(); refreshPreview(); });
        posSelect.addEventListener("change", function () { st.position = posSelect.value; });
        enableToggle.addEventListener("change", function () { st.enabled = enableToggle.checked; });

        document.getElementById("btnQrZaloPhone").addEventListener("click", function () {
          var cleanPhone = String(doc.phone || "").replace(/\D/g, "");
          st.url = cleanPhone ? ("https://zalo.me/" + cleanPhone) : "https://zalo.me/";
          urlInput.value = st.url;
          if (!st.subtitle) { st.subtitle = "Zalo: " + doc.phone; subInput.value = st.subtitle; }
          refreshPreview();
        });
        document.getElementById("btnQrFb").addEventListener("click", function () {
          st.url = "https://facebook.com/";
          urlInput.value = st.url;
          refreshPreview();
        });
        document.getElementById("btnQrForm").addEventListener("click", function () {
          st.url = "https://forms.gle/";
          urlInput.value = st.url;
          refreshPreview();
        });
        document.getElementById("btnQrClear").addEventListener("click", function () {
          st.url = "";
          urlInput.value = "";
          refreshPreview();
        });
        document.getElementById("btnSingleQr").addEventListener("click", function () {
          downloadSingleQr(st.url, st.title, st.subtitle);
        });
        document.getElementById("btnQrCancel").addEventListener("click", closeModal);
        document.getElementById("btnQrSave").addEventListener("click", function () {
          updateDoc(function (d) {
            d.qr = {
              enabled: st.enabled,
              url: st.url,
              title: st.title || "QUÉT MÃ ĐĂNG KÝ",
              subtitle: st.subtitle || "Zalo / Tư vấn",
              position: st.position
            };
          });
          closeModal();
          showNotice("Đã lưu cài đặt mã QR poster.");
        });

        refreshPreview();
      }

      // =====================================================================
      // Smart Schedule Text Parser & Auto-Scheduler
      // =====================================================================
      var DAY_PATTERNS = [
        { day: 0, re: /(^|[\s,:;\-–•|(\/])((?:(?:sáng|chiều|tối|trưa)\s+)?(?:thứ\s*(?:2|hai)|thu\s*(?:2|hai)|t2|monday|mon)(?:\s+(?:sáng|chiều|tối|trưa))?)(?=$|[\s,:;\-–•|)\/.])/ },
        { day: 1, re: /(^|[\s,:;\-–•|(\/])((?:(?:sáng|chiều|tối|trưa)\s+)?(?:thứ\s*(?:3|ba)|thu\s*(?:3|ba)|t3|tuesday|tue)(?:\s+(?:sáng|chiều|tối|trưa))?)(?=$|[\s,:;\-–•|)\/.])/ },
        { day: 2, re: /(^|[\s,:;\-–•|(\/])((?:(?:sáng|chiều|tối|trưa)\s+)?(?:thứ\s*(?:4|tư|tu|bốn|bon)|thu\s*(?:4|tư|tu|bốn|bon)|t4|wednesday|wed)(?:\s+(?:sáng|chiều|tối|trưa))?)(?=$|[\s,:;\-–•|)\/.])/ },
        { day: 3, re: /(^|[\s,:;\-–•|(\/])((?:(?:sáng|chiều|tối|trưa)\s+)?(?:thứ\s*(?:5|năm|nam)|thu\s*(?:5|năm|nam)|t5|thursday)(?:\s+(?:sáng|chiều|tối|trưa))?)(?=$|[\s,:;\-–•|)\/.])/ },
        { day: 4, re: /(^|[\s,:;\-–•|(\/])((?:(?:sáng|chiều|tối|trưa)\s+)?(?:thứ\s*(?:6|sáu|sau)|thu\s*(?:6|sáu|sau)|t6|friday|fri)(?:\s+(?:sáng|chiều|tối|trưa))?)(?=$|[\s,:;\-–•|)\/.])/ },
        { day: 5, re: /(^|[\s,:;\-–•|(\/])((?:(?:sáng|chiều|tối|trưa)\s+)?(?:thứ\s*(?:7|bảy|bay)|thu\s*(?:7|bảy|bay)|t7|saturday|sat)(?:\s+(?:sáng|chiều|tối|trưa))?)(?=$|[\s,:;\-–•|)\/.])/ },
        { day: 6, re: /(^|[\s,:;\-–•|(\/])((?:(?:sáng|chiều|tối|trưa)\s+)?(?:chủ\s*nhật|chu\s*nhat|cn|sunday|sun)(?:\s+(?:sáng|chiều|tối|trưa))?)(?=$|[\s,:;\-–•|)\/.])/ }
      ];

      var KNOWN_CLASS_PATTERNS = [
        { re: /^(crunch\s*fi[ft](?:\s*\([^)]*\))?)(?=$|[\s,:;\-–•|])/ },
        { re: /^(crunch(?:\s*\([^)]*\))?)(?=$|[\s,:;\-–•|])/ },
        { re: /^(flow\s*b\s*b|body\s*balance|bb)(?=$|[\s,:;\-–•|])/ },
        { re: /^(b\s*&\s*t|b\s+and\s+t|bandt)(?=$|[\s,:;\-–•|])/ },
        { re: /^(pilates\s*mat|pilates)(?=$|[\s,:;\-–•|])/ },
        { re: /^(dance\s*fit|dance|zumba)(?=$|[\s,:;\-–•|])/ },
        { re: /^(kick\s*boxing|boxing|box)(?=$|[\s,:;\-–•|])/ },
        { re: /^(yoga|cardio|hiit|core|abs|stretching|stretch|tabata|aerobic|trx|body\s*pump|pump|body\s*combat|combat|spinning|cycling|functional|barre|sculpt)(?=$|[\s,:;\-–•|])/ }
      ];

      var TIME_UNIT_SRC = "(?:\\d{1,2}\\s*(?::|h|g|giờ)\\s*\\d{2}|\\d{1,2}\\s*\\.\\s*\\d{2}|\\d{1,2}\\s*(?:h|giờ)(?=$|[\\s,:;\\-–~•|)]))";
      var TIME_RANGE_RE = new RegExp("(" + TIME_UNIT_SRC + ")\\s*[-–~]\\s*(" + TIME_UNIT_SRC + ")", "i");
      var TIME_SINGLE_RE = new RegExp("(" + TIME_UNIT_SRC + ")", "i");

      function normalizeClassName(rawName) {
        var n = String(rawName || "").trim();
        n = n.replace(/\s*\(\s*/g, " (").replace(/\s*\)/g, ")").replace(/\s+/g, " ");
        var nUp = n.toUpperCase();
        var nCompact = nUp.replace(/\s+/g, "");

        if (nCompact === "BB" || nCompact === "FLOWBB" || nCompact === "BODYBALANCE") return "FLOW BB";
        if (nCompact === "B&T" || nCompact === "BANDT") return "B&T";
        if (nCompact === "BOXING" || nCompact === "BOX" || nCompact === "KICKBOXING") return "BOXING";
        if (nCompact === "PILATES" || nCompact === "PILATESMAT") return "PILATES MAT";
        if (nCompact === "DANCE" || nCompact === "DANCEFIT") return "DANCE FIT";
        if (nCompact.indexOf("CRUNCHFIF") !== -1 || nCompact.indexOf("CRUNCHFIT") !== -1 || nCompact.indexOf("CRUNCH") !== -1) {
          if (n.toLowerCase().indexOf("dây") !== -1 || n.toLowerCase().indexOf("day") !== -1) {
            return "Crunch Fif (dây)";
          }
          return "Crunch Fif";
        }
        return n;
      }

      function cleanTrainerName(raw) {
        return String(raw || "")
          .replace(/^[\s\-:•|]+|[\s\-:•|]+$/g, "")
          .replace(/^(?:hlv|pt|cô|co|thầy|thay|coach|gv|giáo\s*viên)\s+/i, "")
          .replace(/\s+/g, " ")
          .trim();
      }

      function stripLeadingClassFillers(raw) {
        var s = String(raw || "").trim();
        var session = null;
        var prev;
        do {
          prev = s;
          var mSess = s.toLowerCase().match(/^(?:(?:thêm|bổ\s*sung|thêm\s*lớp|lớp|ca|buổi|môn)\s+)?(sáng|chiều|tối|trưa)(?=$|[\s,:;\-–•|])/);
          if (mSess) {
            if (mSess[1] === "sáng" || mSess[1] === "trưa") session = "morning";
            else session = "evening";
            s = s.substring(mSess[0].length).replace(/^[\s\-:•|]+/, "");
            continue;
          }
          var mFil = s.toLowerCase().match(/^(?:thêm|bổ\s*sung|lớp|ca|buổi|môn)(?=$|[\s,:;\-–•|])/);
          if (mFil) {
            s = s.substring(mFil[0].length).replace(/^[\s\-:•|]+/, "");
          }
        } while (s !== prev);
        return { text: s.trim(), session: session };
      }

      function splitClausesOutsideParens(line) {
        var out = [], cur = "", depth = 0;
        for (var i = 0; i < line.length; i++) {
          var ch = line[i];
          if (ch === "(") depth++;
          else if (ch === ")" && depth > 0) depth--;
          if ((ch === "," || ch === ";") && depth === 0) {
            if (cur.trim()) out.push(cur.trim());
            cur = "";
          } else {
            cur += ch;
          }
        }
        if (cur.trim()) out.push(cur.trim());
        return out;
      }

      function extractDayInfo(raw, startOnly) {
        var lower = String(raw || "").toLowerCase();
        var best = null;
        for (var i = 0; i < DAY_PATTERNS.length; i++) {
          var m = lower.match(DAY_PATTERNS[i].re);
          if (!m) continue;
          var tokenStart = m.index + m[1].length;
          var tokenLen = m[2].length;
          if (startOnly && tokenStart !== 0) continue;
          if (!best || tokenStart < best.start || (tokenStart === best.start && tokenLen > best.len)) {
            best = { day: DAY_PATTERNS[i].day, start: tokenStart, len: tokenLen, matched: m[2] };
          }
        }
        if (!best) return null;
        var session = null;
        if (/(?:sáng|trưa)/.test(best.matched)) session = "morning";
        else if (/(?:chiều|tối)/.test(best.matched)) session = "evening";
        var before = raw.substring(0, best.start).replace(/[\s\-:•|]+$/, "");
        var after = raw.substring(best.start + best.len).replace(/^[\s\-:•|]+/, "");
        var rest = (before && after) ? (before + " " + after) : (before || after);
        return { day: best.day, session: session, start: best.start, len: best.len, rest: rest.trim() };
      }

      function cleanHourMin(s, sessionHint) {
        var t = String(s || "").toLowerCase().replace(/giờ/g, ":").replace(/[hg\.]/g, ":").replace(/\s+/g, "");
        if (t.indexOf(":") === -1) t += ":00";
        var parts = t.split(":");
        var h = parseInt(parts[0], 10);
        var m = parts.length > 1 && parts[1] !== "" ? parseInt(parts[1], 10) : 0;
        if (isNaN(h) || isNaN(m) || h < 0 || h > 23 || m < 0 || m > 59) return null;
        if (sessionHint === "evening" && h >= 1 && h <= 11) h += 12;
        return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
      }

      function extractTimeInfo(raw, sessionHint) {
        var lower = String(raw || "").toLowerCase();
        var mRange = lower.match(TIME_RANGE_RE);
        if (mRange) {
          var s1 = cleanHourMin(mRange[1], sessionHint);
          var e1 = cleanHourMin(mRange[2], sessionHint);
          if (s1 && e1) {
            return {
              start: s1, end: e1,
              index: mRange.index, len: mRange[0].length,
              before: raw.substring(0, mRange.index).replace(/^[\s\-:•|]+|[\s\-:•|]+$/g, ""),
              after: raw.substring(mRange.index + mRange[0].length).replace(/^[\s\-:•|]+|[\s\-:•|]+$/g, "")
            };
          }
        }
        var mSingle = lower.match(TIME_SINGLE_RE);
        if (mSingle) {
          if (mSingle.index > 0 && /[0-9]/.test(lower[mSingle.index - 1])) return null;
          var s2 = cleanHourMin(mSingle[1], sessionHint);
          if (s2) {
            var sp = s2.split(":");
            var endH = (parseInt(sp[0], 10) + 1) % 24;
            var e2 = (endH < 10 ? "0" : "") + endH + ":" + sp[1];
            return {
              start: s2, end: e2,
              index: mSingle.index, len: mSingle[0].length,
              before: raw.substring(0, mSingle.index).replace(/^[\s\-:•|]+|[\s\-:•|]+$/g, ""),
              after: raw.substring(mSingle.index + mSingle[0].length).replace(/^[\s\-:•|]+|[\s\-:•|]+$/g, "")
            };
          }
        }
        return null;
      }

      function matchKnownClassAtStart(text, extraClassNames) {
        var s = String(text || "").trim();
        if (!s) return null;
        var lower = s.toLowerCase();
        for (var i = 0; i < KNOWN_CLASS_PATTERNS.length; i++) {
          var m = lower.match(KNOWN_CLASS_PATTERNS[i].re);
          if (m) {
            var matchedRaw = s.substring(0, m[1].length);
            var rest = s.substring(m[1].length).replace(/^[\s\-:•|]+/, "").trim();
            return { name: normalizeClassName(matchedRaw), rest: rest };
          }
        }
        if (extraClassNames && extraClassNames.length) {
          var sorted = extraClassNames.slice().sort(function (a, b) { return b.length - a.length; });
          for (var j = 0; j < sorted.length; j++) {
            var cn = sorted[j];
            if (!cn) continue;
            var cLow = cn.toLowerCase();
            if (lower === cLow || (lower.indexOf(cLow) === 0 && /[\s,:;\-–•|]/.test(lower[cLow.length]))) {
              return {
                name: normalizeClassName(s.substring(0, cn.length)),
                rest: s.substring(cn.length).replace(/^[\s\-:•|]+/, "").trim()
              };
            }
          }
        }
        return null;
      }

      function parseScheduleText(text, baseClasses) {
        var lines = String(text || "").split(/\r?\n/);
        var currentDay = null;
        var currentSession = null;
        var working = [];
        var logs = []; // { type: "ok"|"del"|"warn", text: string }
        var hasCommands = false;
        var parsedClausesCount = 0;
        var changedCount = 0;

        if (baseClasses && baseClasses.length) {
          baseClasses.forEach(function (c) {
            working.push({
              id: c.id,
              day: c.day,
              dayName: DAY_NAMES[c.day],
              name: c.name,
              start: c.start,
              end: c.end,
              trainer: c.trainer || "",
              color: c.color,
              icon: c.icon,
              _fromExisting: true,
              _modified: false
            });
          });
        }

        function knownClassNames() {
          var map = {};
          CLASS_PRESETS.forEach(function (p) { map[p.name] = 1; });
          working.forEach(function (c) { if (c.name) map[c.name] = 1; });
          return Object.keys(map);
        }

        function findMatches(day, className, timeStart, trainerHint) {
          var normC = className ? normalizeClassName(className).toUpperCase() : "";
          var trLow = trainerHint ? trainerHint.toLowerCase() : "";
          var pool = working.filter(function (c) {
            return day === null || c.day === day;
          });
          if (timeStart && normC) {
            var mBoth = pool.filter(function (c) {
              return c.start === timeStart && normalizeClassName(c.name).toUpperCase() === normC;
            });
            if (mBoth.length) return mBoth;
          }
          if (normC) {
            var mExact = pool.filter(function (c) {
              return normalizeClassName(c.name).toUpperCase() === normC;
            });
            if (mExact.length) return mExact;
            var mSub = pool.filter(function (c) {
              var cn = normalizeClassName(c.name).toUpperCase();
              return cn.indexOf(normC) !== -1 || normC.indexOf(cn) !== -1;
            });
            if (mSub.length) return mSub;
          }
          if (timeStart) {
            var mTime = pool.filter(function (c) { return c.start === timeStart; });
            if (mTime.length) return mTime;
          }
          if (trLow) {
            var mTr = pool.filter(function (c) {
              return (c.trainer || "").toLowerCase() === trLow;
            });
            if (mTr.length) return mTr;
          }
          return [];
        }

        function handleCancelClause(rawClause) {
          hasCommands = true;
          var body = rawClause.replace(/^(?:hủy|huỷ|xóa|xoá|bỏ|nghỉ|off|cancel|xoa|huy)(?=$|[\s,:;\-–•|])/i, "")
            .replace(/(?:^|\s)(?:nghỉ|off)$/i, "")
            .trim();
          var dInfo = extractDayInfo(body, false);
          var targetDay = currentDay;
          var sess = currentSession;
          if (dInfo) {
            targetDay = dInfo.day;
            currentDay = dInfo.day;
            if (dInfo.session) { sess = dInfo.session; currentSession = dInfo.session; }
            body = dInfo.rest;
          }
          var tInfo = extractTimeInfo(body, sess);
          var targetTime = null;
          if (tInfo) {
            targetTime = tInfo.start;
            body = ((tInfo.before || "") + " " + (tInfo.after || "")).trim();
          }
          var fil = stripLeadingClassFillers(body);
          body = fil.text.replace(/^(?:toàn\s*bộ|tất\s*cả|cả\s*ngày|hết)\s*/i, "").trim();

          var isWholeDay = !body && !targetTime && targetDay !== null;
          var matched = isWholeDay
            ? working.filter(function (c) { return c.day === targetDay; })
            : findMatches(targetDay, body, targetTime, cleanTrainerName(body));

          if (matched.length > 0) {
            var ids = {};
            matched.forEach(function (m) { ids[m._uid || (m.day + ":" + m.start + ":" + m.name)] = true; });
            working = working.filter(function (c) {
              return !ids[c._uid || (c.day + ":" + c.start + ":" + c.name)];
            });
            changedCount += matched.length;
            if (isWholeDay) {
              logs.push({ type: "del", text: "🗑️ Đã hủy toàn bộ " + matched.length + " lớp của " + DAY_NAMES[targetDay] });
            } else {
              matched.forEach(function (m) {
                logs.push({ type: "del", text: "🗑️ Đã hủy " + DAY_NAMES[m.day] + " • " + m.name + " (" + fmtTime(m.start) + ")" });
              });
            }
          } else {
            var desc = (body ? '"' + normalizeClassName(body) + '" ' : "") + (targetTime ? fmtTime(targetTime) + " " : "") + (targetDay !== null ? "ở " + DAY_NAMES[targetDay] : "");
            logs.push({ type: "warn", text: "⚠️ Không tìm thấy lớp " + desc.trim() + " để hủy." });
          }
        }

        function handleEditClause(rawClause) {
          hasCommands = true;
          var lower = rawClause.toLowerCase();
          var mArrow = lower.match(/\s+(?:thành|sang|qua)\s+|\s*(?:->|→|=>)\s*/);
          if (!mArrow) {
            logs.push({ type: "warn", text: '⚠️ Chưa hiểu lệnh đổi: "' + rawClause + '" (hãy ghi dạng: Đổi lớp ... thành ...)' });
            return;
          }
          var leftRaw = rawClause.substring(0, mArrow.index).trim();
          var rightRaw = rawClause.substring(mArrow.index + mArrow[0].length).trim();

          // Detect explicit verb target hint (e.g. "đổi hlv", "đổi giờ", "đổi tên lớp")
          var verbTarget = null;
          var lLow = leftRaw.toLowerCase();
          var mVerb = lLow.match(/^(?:đổi|sửa|thay(?:\s+đổi)?|chuyển|dời|cập\s+nhật|điều\s+chỉnh|doi|sua|chuyen)\s*/);
          if (mVerb) {
            leftRaw = leftRaw.substring(mVerb[0].length).trim();
            lLow = leftRaw.toLowerCase();
          }
          if (/^(?:hlv|pt|coach|giáo\s*viên|cô|thầy)(?=$|\s)/.test(lLow)) {
            verbTarget = "trainer";
            leftRaw = leftRaw.replace(/^(?:hlv|pt|coach|giáo\s*viên|cô|thầy)\s*/i, "").trim();
          } else if (/^(?:giờ|khung\s*giờ|thời\s*gian)(?=$|\s)/.test(lLow)) {
            verbTarget = "time";
            leftRaw = leftRaw.replace(/^(?:giờ|khung\s*giờ|thời\s*gian)\s*/i, "").trim();
          } else if (/^(?:tên\s*lớp|môn)(?=$|\s)/.test(lLow)) {
            verbTarget = "class";
            leftRaw = leftRaw.replace(/^(?:tên\s*lớp|môn)\s*/i, "").trim();
          }

          // Parse left side: day, time, class / trainer
          var dLeft = extractDayInfo(leftRaw, false);
          var targetDay = currentDay;
          var sess = currentSession;
          if (dLeft) {
            targetDay = dLeft.day;
            currentDay = dLeft.day;
            if (dLeft.session) { sess = dLeft.session; currentSession = dLeft.session; }
            leftRaw = dLeft.rest;
          }
          var tLeft = extractTimeInfo(leftRaw, sess);
          var targetTime = null;
          if (tLeft) {
            targetTime = tLeft.start;
            leftRaw = ((tLeft.before || "") + " " + (tLeft.after || "")).trim();
          }
          var filLeft = stripLeadingClassFillers(leftRaw);
          if (filLeft.session) sess = filLeft.session;
          leftRaw = filLeft.text.replace(/^(?:của|ở|tại|vào|ngày|lúc)\s+/i, "").replace(/\s+(?:ở|tại|vào|ngày|lúc)$/i, "").trim();

          var leftClass = "";
          var leftTrainer = "";
          var kcLeft = matchKnownClassAtStart(leftRaw, knownClassNames());
          if (kcLeft) {
            leftClass = kcLeft.name;
            leftTrainer = cleanTrainerName(kcLeft.rest);
          } else if (leftRaw) {
            leftClass = leftRaw;
            leftTrainer = cleanTrainerName(leftRaw);
          }

          // Parse right side: newDay, newTime, newClass, newTrainer
          var rightWork = rightRaw;
          var dRight = extractDayInfo(rightWork, false);
          var newDay = null;
          var rightSess = sess;
          if (dRight) {
            newDay = dRight.day;
            if (dRight.session) rightSess = dRight.session;
            rightWork = dRight.rest;
          }
          var tRight = extractTimeInfo(rightWork, rightSess);
          var newStart = null, newEnd = null;
          if (tRight) {
            newStart = tRight.start;
            newEnd = tRight.end;
            rightWork = ((tRight.before || "") + " " + (tRight.after || "")).trim();
          }

          var newName = null;
          var newTrainer = null;
          rightWork = rightWork.replace(/^[\s\-:•|]+|[\s\-:•|]+$/g, "").trim();
          if (rightWork) {
            if (/^(?:hlv|pt|coach|cô|thầy|gv|giáo\s*viên)\s+/i.test(rightWork)) {
              newTrainer = cleanTrainerName(rightWork);
            } else if (/^(?:lớp|môn)\s+/i.test(rightWork)) {
              var strippedClass = rightWork.replace(/^(?:lớp|môn)\s+/i, "").trim();
              var kcExp = matchKnownClassAtStart(strippedClass, knownClassNames());
              if (kcExp) {
                newName = kcExp.name;
                if (kcExp.rest) newTrainer = cleanTrainerName(kcExp.rest);
              } else {
                newName = normalizeClassName(strippedClass);
              }
            } else if (verbTarget === "trainer") {
              newTrainer = cleanTrainerName(rightWork);
            } else if (verbTarget === "class") {
              newName = normalizeClassName(rightWork);
            } else {
              var kcRight = matchKnownClassAtStart(rightWork, knownClassNames());
              if (kcRight) {
                newName = kcRight.name;
                if (kcRight.rest) newTrainer = cleanTrainerName(kcRight.rest);
              } else {
                newTrainer = cleanTrainerName(rightWork);
              }
            }
          }

          // Locate target class(es)
          var matches = findMatches(targetDay, leftClass, targetTime, leftTrainer);
          if (matches.length === 0) {
            var dayLabel = targetDay !== null ? DAY_NAMES[targetDay] : "lịch";
            var existingOnDay = targetDay !== null
              ? working.filter(function (c) { return c.day === targetDay; }).map(function (c) { return c.name + " " + fmtTime(c.start); })
              : [];
            var hintExisting = existingOnDay.length
              ? " (" + dayLabel + " hiện có: " + existingOnDay.join(", ") + ")"
              : (targetDay !== null ? " (" + dayLabel + " chưa có lớp nào)" : "");
            var targetDesc = (leftClass ? '"' + normalizeClassName(leftClass) + '" ' : "") + (targetTime ? fmtTime(targetTime) + " " : "");
            logs.push({
              type: "warn",
              text: "⚠️ Không tìm thấy lớp " + targetDesc.trim() + " ở " + dayLabel + ' để đổi thành "' + rightRaw + '"' + hintExisting
            });
            return;
          }

          // If day wasn't specified and multiple days matched, warn so we don't blindly edit wrong day
          if (targetDay === null && matches.length > 1) {
            var dayList = [];
            matches.forEach(function (m) {
              if (dayList.indexOf(DAY_NAMES[m.day]) === -1) dayList.push(DAY_NAMES[m.day]);
            });
            if (dayList.length > 1) {
              logs.push({
                type: "warn",
                text: '⚠️ Có nhiều lớp "' + normalizeClassName(leftClass) + '" ở ' + dayList.join(", ") + " — vui lòng ghi rõ thứ cần đổi."
              });
              return;
            }
          }

          matches.forEach(function (target) {
            var changes = [];
            if (newDay !== null && newDay !== target.day) {
              changes.push(DAY_NAMES[target.day] + " → " + DAY_NAMES[newDay]);
              target.day = newDay;
              target.dayName = DAY_NAMES[newDay];
            }
            if (newStart && (newStart !== target.start || newEnd !== target.end)) {
              changes.push(fmtTime(target.start) + " → " + fmtTime(newStart));
              target.start = newStart;
              target.end = newEnd;
            }
            if (newName && newName !== target.name) {
              changes.push(target.name + " → " + newName);
              target.name = newName;
              var pr = presetFor(newName);
              if (pr) { target.color = pr.color; target.icon = pr.icon; }
            }
            if (newTrainer !== null && newTrainer !== "") {
              var oldT = target.trainer || "chưa có HLV";
              if (newTrainer !== target.trainer) {
                changes.push("HLV " + oldT + " → " + newTrainer);
              }
              target.trainer = newTrainer;
            }
            target._modified = true;
            // If moved onto a cell already occupied by another class, replace the old colliding class
            if ((newDay !== null || newStart) && working.length > 1) {
              working = working.filter(function (item) {
                return item === target || !(item.day === target.day && item.start === target.start);
              });
            }
            changedCount++;
            logs.push({
              type: "ok",
              text: "✏️ Đã đổi " + DAY_NAMES[target.day] + " • " + target.name + " (" + fmtTime(target.start) + "): " + (changes.length ? changes.join(", ") : rightRaw)
            });
          });
        }

        var uidSeq = 1;
        for (var i = 0; i < lines.length; i++) {
          var lineRaw = lines[i].trim();
          if (!lineRaw) continue;

          var clauses = splitClausesOutsideParens(lineRaw);
          for (var ci = 0; ci < clauses.length; ci++) {
            var raw = clauses[ci].trim();
            if (!raw) continue;

            raw = raw.replace(/^[\s\-*•|]+/, "");
            if (/^\d{1,2}[\.\)]\s+[A-Za-zÀ-ỹ]/.test(raw)) {
              raw = raw.replace(/^\d{1,2}[\.\)]\s+/, "");
            }

            var rLow = raw.toLowerCase();

            // Check if clause starts with edit command directly
            if (/^(?:đổi|sửa|thay(?:\s+đổi)?|chuyển|dời|cập\s+nhật|điều\s+chỉnh|doi|sua|chuyen)(?=$|[\s,:;\-–•|])/.test(rLow)) {
              handleEditClause(raw);
              continue;
            }

            // Check if clause starts with cancel command directly
            if (/^(?:hủy|huỷ|xóa|xoá|bỏ|nghỉ|off|cancel|xoa|huy)(?=$|[\s,:;\-–•|])/.test(rLow)) {
              handleCancelClause(raw);
              continue;
            }

            // Check if clause starts with a day (e.g. "Sáng t7", "Chủ Nhật: Boxing 9: 00 Susan", "T5 đổi B&T thành Harry", "Chủ nhật nghỉ")
            var dStart = extractDayInfo(raw, true);
            if (dStart) {
              currentDay = dStart.day;
              currentSession = dStart.session;
              if (!dStart.rest) continue;
              raw = dStart.rest;
              rLow = raw.toLowerCase();

              if (/^(?:đổi|sửa|thay(?:\s+đổi)?|chuyển|dời|cập\s+nhật|điều\s+chỉnh|doi|sua|chuyen)(?=$|[\s,:;\-–•|])/.test(rLow)) {
                handleEditClause(raw);
                continue;
              }
              if (/^(?:hủy|huỷ|xóa|xoá|bỏ|nghỉ|off|cancel|xoa|huy)(?=$|[\s,:;\-–•|])/.test(rLow)) {
                handleCancelClause(raw);
                continue;
              }
            }

            // Check if clause has an inline transition arrow (e.g. "Boxing t3 -> Harry")
            if (/\s+(?:thành|sang|qua)\s+|\s*(?:->|→|=>)\s*/.test(rLow) && !extractTimeInfo(raw, currentSession)) {
              handleEditClause(raw);
              continue;
            }

            // Strip filler prefixes like "lớp sáng ", "thêm lớp ", "ca tối "
            var fil = stripLeadingClassFillers(raw);
            var clauseSession = fil.session || currentSession;
            raw = fil.text;

            // Check if a day is embedded inside the clause (e.g. "Boxing T5 8:45 Harry")
            var tInfo = extractTimeInfo(raw, clauseSession);
            if (!tInfo) {
              // Check trailing "nghỉ" (e.g. "Boxing T3 nghỉ")
              if (/\s+(?:nghỉ|off)$/i.test(raw)) {
                handleCancelClause(raw);
                continue;
              }
              continue;
            }

            var before = tInfo.before;
            var after = tInfo.after;
            var clauseDay = currentDay;

            // Check if day was inside before or after
            var dInBefore = extractDayInfo(before, false);
            if (dInBefore) {
              clauseDay = dInBefore.day;
              currentDay = dInBefore.day;
              if (dInBefore.session) clauseSession = dInBefore.session;
              before = dInBefore.rest;
            } else {
              var dInAfter = extractDayInfo(after, false);
              if (dInAfter) {
                clauseDay = dInAfter.day;
                currentDay = dInAfter.day;
                if (dInAfter.session) clauseSession = dInAfter.session;
                after = dInAfter.rest;
              }
            }

            if (clauseDay === null) continue;

            // Re-evaluate time if session changed to evening
            if (clauseSession === "evening" && parseInt(tInfo.start.split(":")[0], 10) < 12) {
              var tRe = extractTimeInfo(raw, "evening");
              if (tRe) tInfo = tRe;
            }

            before = stripLeadingClassFillers(before).text;

            var name = "";
            var trainer = "";

            if (before && after) {
              name = before;
              trainer = after;
            } else if (before && !after) {
              name = before;
              trainer = "";
            } else if (!before && after) {
              var kcAfter = matchKnownClassAtStart(after, knownClassNames());
              if (kcAfter) {
                name = kcAfter.name;
                trainer = kcAfter.rest;
              } else {
                var tokens = after.split(/\s+/);
                if (tokens.length === 1) {
                  name = tokens[0];
                  trainer = "";
                } else {
                  name = tokens.slice(0, -1).join(" ");
                  trainer = tokens[tokens.length - 1];
                }
              }
            }

            trainer = cleanTrainerName(trainer);
            var nameClean = normalizeClassName(name);
            if (!nameClean) continue;

            parsedClausesCount++;

            // Upsert: if same (day, start) already exists, update it instead of creating a duplicate!
            var existingIdx = -1;
            for (var k = 0; k < working.length; k++) {
              if (working[k].day === clauseDay && working[k].start === tInfo.start) {
                existingIdx = k;
                break;
              }
            }
            if (existingIdx !== -1) {
              var prevItem = working[existingIdx];
              var finalTrainer = trainer || (prevItem.name === nameClean ? prevItem.trainer : "");
              var didChange = prevItem.name !== nameClean || prevItem.end !== tInfo.end || prevItem.trainer !== finalTrainer;
              prevItem.name = nameClean;
              prevItem.end = tInfo.end;
              prevItem.trainer = finalTrainer;
              prevItem._modified = true;
              var prU = presetFor(nameClean);
              if (prU) { prevItem.color = prU.color; prevItem.icon = prU.icon; }
              if (didChange) {
                changedCount++;
                logs.push({
                  type: "ok",
                  text: "🔄 Cập nhật " + DAY_NAMES[clauseDay] + " • " + nameClean + " (" + fmtTime(tInfo.start) + ")" + (finalTrainer ? " → HLV: " + finalTrainer : "")
                });
              }
            } else {
              working.push({
                _uid: "p_" + (uidSeq++),
                day: clauseDay,
                dayName: DAY_NAMES[clauseDay],
                name: nameClean,
                start: tInfo.start,
                end: tInfo.end,
                trainer: trainer,
                _added: true
              });
              changedCount++;
            }
          }
        }

        return {
          classes: working,
          logs: logs,
          hasCommands: hasCommands,
          parsedClausesCount: parsedClausesCount,
          changedCount: changedCount
        };
      }

      var SAMPLE_SCHEDULE_TEXT = "Sáng t7\n" +
        "Bb 7:30 Leona\n" +
        "8:45 Boxing Harry\n" +
        "Sáng T6\n" +
        "Flow BB 7:30 Candy\n" +
        "Crunch Fif( dây) 8:45 Brian\n" +
        "T5 Flow BB 7:30 Leona\n" +
        "B&T 8:45\n" +
        "T4 Flow BB 7:30 Daisy\n" +
        "Crunch Fif ( dây) 8:45 Daisy\n" +
        "T3 Flow BB 7:30 Lucy\n" +
        "Boxing 8:45 Lucy\n" +
        "T2 Flow BB 7:30 Leona\n" +
        "B& T 8:45 Leona";

      function openSmartScheduleModal() {
        var html = '<div class="smart-schedule-modal">' +
          '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; gap:8px; flex-wrap:wrap;">' +
          '<span style="font-size:13px; color:#64748b;">Dán tin nhắn lịch tập hoặc câu lệnh đổi/hủy lớp (Zalo, Messenger, ghi chú...):</span>' +
          '<div style="display:flex; gap:6px;">' +
          '<button type="button" class="btn btn-soft" id="btnSmartSample" style="font-size:12px; padding:4px 10px;">📋 Dán mẫu nhanh</button>' +
          '<button type="button" class="btn btn-soft" id="btnSmartClear" style="font-size:12px; padding:4px 10px;">✕ Xóa</button>' +
          '</div></div>' +
          '<textarea id="smartScheduleText" class="finput" style="min-height:170px; font-family:monospace; font-size:13px; line-height:1.5; resize:vertical; width:100%; box-sizing:border-box; margin-bottom:12px;" placeholder="Ví dụ nhập lịch:\nSáng t7\nBb 7:30 Leona\n8:45 Boxing Harry\nChủ Nhật: Boxing 9:00 Susan\n\nHoặc ghi thêm lệnh đổi/hủy lớp:\nĐổi lớp Boxing t3 thành Harry, B&T 8:45 Leona\nHủy lớp B&T t5"></textarea>' +
          '<div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:6px;">' +
          '<strong style="font-size:13px; color:#334155;">Xem trước kết quả nhận diện:</strong>' +
          '<span id="smartParsedCount" class="smart-badge">0 lớp</span></div>' +
          '<div id="smartPreview" class="smart-preview">' +
          '<div style="color:#94a3b8; text-align:center; padding:18px 0;">Hãy dán hoặc gõ nội dung lịch vào ô trên để xem trước phân tích.</div></div>' +
          '<div style="margin-top:14px; background:#f1f5f9; padding:10px 14px; border-radius:8px; font-size:13px;">' +
          '<label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:600; color:#1e293b; margin-bottom:6px;">' +
          '<input type="checkbox" id="smartSyncSlots" checked style="width:16px; height:16px; accent-color:#2563eb;" />' +
          '<span>Tự động đồng bộ khung giờ poster theo giờ lớp nhận diện (07:30, 08:45, 09:00...)</span></label>' +
          '<div style="display:flex; align-items:center; gap:16px; margin-top:6px; color:#475569; flex-wrap:wrap;">' +
          '<span style="font-weight:600;">Chế độ xếp:</span>' +
          '<label style="display:inline-flex; align-items:center; gap:4px; cursor:pointer;">' +
          '<input type="radio" name="smartMode" value="replace" checked style="accent-color:#2563eb;" /> Thay thế toàn bộ lịch hiện có</label>' +
          '<label style="display:inline-flex; align-items:center; gap:4px; cursor:pointer;">' +
          '<input type="radio" name="smartMode" value="merge" style="accent-color:#2563eb;" /> Ghép thêm / Cập nhật lịch đang có</label>' +
          '</div></div>' +
          '<div class="right-actions" style="margin-top:14px;">' +
          '<button type="button" class="btn btn-ghost" id="btnSmartCancel">Hủy</button>' +
          '<button type="button" class="btn btn-primary" id="btnSmartApply" disabled style="background:#2563eb; color:#fff;">⚡ Xếp lên lịch ngay</button></div></div>';

        modalShell("Tự động xếp lịch từ văn bản", html);

        var ta = document.getElementById("smartScheduleText");
        var preview = document.getElementById("smartPreview");
        var countBadge = document.getElementById("smartParsedCount");
        var btnApply = document.getElementById("btnSmartApply");
        var modeRadios = modalRoot.querySelectorAll('input[name="smartMode"]');
        var userChoseMode = false;
        var currentResult = { classes: [], logs: [], changedCount: 0 };

        function getMode() {
          var el = modalRoot.querySelector('input[name="smartMode"]:checked');
          return el ? el.value : "replace";
        }

        function setMode(val) {
          Array.prototype.forEach.call(modeRadios, function (r) {
            r.checked = (r.value === val);
          });
        }

        function renderPreview() {
          var text = ta.value;
          if (!text.trim()) {
            currentResult = { classes: [], logs: [], changedCount: 0 };
            btnApply.disabled = true;
            countBadge.textContent = "0 lớp";
            countBadge.style.background = "#e2e8f0";
            countBadge.style.color = "#64748b";
            preview.innerHTML = '<div style="color:#94a3b8; text-align:center; padding:18px 0;">Hãy dán hoặc gõ nội dung lịch vào ô trên để xem trước phân tích.</div>';
            return;
          }

          // Auto-switch to merge mode when user pastes ONLY short edit/cancel commands while poster already has classes
          if (!userChoseMode && doc.classes.length > 0) {
            var dryReplace = parseScheduleText(text, null);
            if (dryReplace.hasCommands && dryReplace.parsedClausesCount <= 2) {
              setMode("merge");
            } else if (dryReplace.parsedClausesCount >= 4) {
              setMode("replace");
            }
          }

          var mode = getMode();
          currentResult = parseScheduleText(text, mode === "merge" ? doc.classes : null);
          var classes = currentResult.classes;
          var logs = currentResult.logs;

          var canApply = mode === "merge" ? (currentResult.changedCount > 0) : (classes.length > 0);
          btnApply.disabled = !canApply;

          var pHtml = "";
          if (logs.length > 0) {
            pHtml += '<div class="smart-log-box">';
            logs.forEach(function (lg) {
              var clsLog = lg.type === "ok" ? "smart-log-ok" : (lg.type === "del" ? "smart-log-del" : "smart-log-warn");
              pHtml += '<div class="smart-log-item ' + clsLog + '">' + esc(lg.text) + '</div>';
            });
            pHtml += '</div>';
          }

          if (classes.length === 0 && logs.length === 0) {
            countBadge.textContent = "0 lớp";
            countBadge.style.background = "#e2e8f0";
            countBadge.style.color = "#64748b";
            preview.innerHTML = '<div style="color:#94a3b8; text-align:center; padding:18px 0;">Chưa nhận diện được lớp nào. Hãy kiểm tra lại thứ và giờ (ví dụ: T2 Flow BB 7:30 Leona).</div>';
            return;
          }

          var daysMap = {};
          classes.forEach(function (c) { daysMap[c.day] = (daysMap[c.day] || 0) + 1; });
          var numDays = Object.keys(daysMap).length;
          if (mode === "merge") {
            countBadge.textContent = currentResult.changedCount > 0
              ? (currentResult.changedCount + " thay đổi • Tổng " + classes.length + " lớp")
              : "Chưa có thay đổi mới";
          } else {
            countBadge.textContent = classes.length + " lớp trên " + numDays + " ngày";
          }
          countBadge.style.background = canApply ? "#dcfce7" : "#fef3c7";
          countBadge.style.color = canApply ? "#166534" : "#92400e";

          for (var d = 0; d < 7; d++) {
            var dayClasses = classes.filter(function (c) { return c.day === d; });
            if (dayClasses.length === 0) continue;
            dayClasses.sort(function (a, b) { return a.start.localeCompare(b.start); });

            pHtml += '<div class="smart-day-row">';
            pHtml += '<div class="smart-day-head"><span>' + esc(DAY_NAMES[d]) + '</span><span class="smart-badge" style="background:#f1f5f9; color:#475569;">' + dayClasses.length + ' lớp</span></div>';
            pHtml += '<div style="display:flex; flex-wrap:wrap;">';
            dayClasses.forEach(function (c) {
              var preset = presetFor(c.name);
              var col = c.color || (preset ? preset.color : "#475569");
              var highlight = (mode === "merge" && (c._added || c._modified))
                ? " background:#eff6ff; border-color:#93c5fd;"
                : "";
              pHtml += '<div class="smart-class-pill" style="border-left:4px solid ' + esc(col) + ';' + highlight + '">' +
                '<strong style="color:#0f172a;">' + esc(c.name) + '</strong>' +
                '<span style="color:#64748b; font-size:11px;">' + esc(fmtTime(c.start)) + ' - ' + esc(fmtTime(c.end)) + '</span>' +
                (c.trainer ? '<span style="color:#0284c7; font-weight:700; font-size:11px;">HLV: ' + esc(c.trainer) + '</span>' : '') +
                '</div>';
            });
            pHtml += '</div></div>';
          }
          preview.innerHTML = pHtml;
        }

        ta.addEventListener("input", renderPreview);
        Array.prototype.forEach.call(modeRadios, function (r) {
          r.addEventListener("change", function () {
            userChoseMode = true;
            renderPreview();
          });
        });
        document.getElementById("btnSmartSample").addEventListener("click", function () {
          ta.value = SAMPLE_SCHEDULE_TEXT;
          renderPreview();
        });
        document.getElementById("btnSmartClear").addEventListener("click", function () {
          ta.value = "";
          userChoseMode = false;
          renderPreview();
          ta.focus();
        });
        document.getElementById("btnSmartCancel").addEventListener("click", closeModal);
        btnApply.addEventListener("click", function () {
          var sync = document.getElementById("smartSyncSlots").checked;
          applySmartSchedule(currentResult.classes, sync, getMode(), currentResult.changedCount);
        });
      }

      function applySmartSchedule(finalClasses, syncSlots, mode, changedCount) {
        if (!finalClasses) return;
        if (mode !== "merge" && finalClasses.length === 0) return;

        updateDoc(function (d) {
          if (syncSlots) {
            var uniqueBySec = { morning: [], evening: [] };
            var seenStarts = {};
            finalClasses.forEach(function (c) {
              var h = parseInt(c.start.split(":")[0], 10);
              var sec = h < 12 ? "morning" : "evening";
              var k = sec + "_" + c.start;
              if (!seenStarts[k]) {
                seenStarts[k] = true;
                uniqueBySec[sec].push({ start: c.start, end: c.end, section: sec });
              }
            });

            ["morning", "evening"].forEach(function (sec) {
              uniqueBySec[sec].sort(function (a, b) {
                return a.start.localeCompare(b.start);
              });

              var secSlots = d.slots.filter(function (s) { return s.section === sec; });
              var needed = uniqueBySec[sec];

              var matchedSlotIds = {};
              needed.forEach(function (req) {
                for (var i = 0; i < secSlots.length; i++) {
                  if (!matchedSlotIds[secSlots[i].id] && secSlots[i].start === req.start) {
                    matchedSlotIds[secSlots[i].id] = true;
                    secSlots[i].end = req.end;
                    req.slotId = secSlots[i].id;
                    break;
                  }
                }
              });

              needed.forEach(function (req) {
                if (!req.slotId) {
                  for (var i = 0; i < secSlots.length; i++) {
                    if (!matchedSlotIds[secSlots[i].id]) {
                      matchedSlotIds[secSlots[i].id] = true;
                      secSlots[i].start = req.start;
                      secSlots[i].end = req.end;
                      req.slotId = secSlots[i].id;
                      break;
                    }
                  }
                }
              });

              needed.forEach(function (req) {
                if (!req.slotId) {
                  var newId = uid();
                  var newSlot = { id: newId, start: req.start, end: req.end, section: sec };
                  d.slots.push(newSlot);
                  req.slotId = newId;
                }
              });
            });

            // Keep slots neatly sorted chronologically within morning and evening
            d.slots.sort(function (a, b) {
              if (a.section !== b.section) return a.section === "morning" ? -1 : 1;
              return a.start.localeCompare(b.start);
            });
          }

          function getSlotForClass(cls) {
            var h = parseInt(cls.start.split(":")[0], 10);
            var sec = h < 12 ? "morning" : "evening";
            var secSlots = d.slots.filter(function (s) { return s.section === sec; });
            if (secSlots.length === 0) secSlots = d.slots;

            for (var i = 0; i < secSlots.length; i++) {
              if (secSlots[i].start === cls.start) return secSlots[i].id;
            }
            var best = secSlots[0];
            var bestDiff = 999999;
            var cMin = h * 60 + parseInt(cls.start.split(":")[1], 10);
            secSlots.forEach(function (s) {
              var sp = s.start.split(":");
              var sMin = parseInt(sp[0], 10) * 60 + parseInt(sp[1], 10);
              var diff = Math.abs(sMin - cMin);
              if (diff < bestDiff) {
                bestDiff = diff;
                best = s;
              }
            });
            return best ? best.id : d.slots[0].id;
          }

          var newClasses = finalClasses.map(function (c) {
            var slotId = getSlotForClass(c);
            var preset = presetFor(c.name);
            return {
              id: c.id || uid(),
              day: c.day,
              slotId: slotId,
              name: c.name,
              start: c.start,
              end: c.end,
              trainer: c.trainer || "NA",
              color: c.color || (preset ? preset.color : "#64748b"),
              icon: c.icon || (preset ? preset.icon : "activity")
            };
          });

          newClasses.sort(function (a, b) {
            if (a.day !== b.day) return a.day - b.day;
            return a.start.localeCompare(b.start);
          });

          d.classes = newClasses;
        });

        closeModal();
        if (mode === "merge") {
          showNotice("⚡ Đã cập nhật " + (changedCount || 1) + " thay đổi vào lịch thành công!");
        } else {
          showNotice("⚡ Đã tự động xếp " + finalClasses.length + " lớp lên lịch thành công!");
        }
      }

      // =====================================================================
      // PNG export (canvas poster, same layout as on screen)
      // =====================================================================
      var EW = 1280, EPAD = 28, ETIME_W = 108, EHEADER_H = 138, EDATE_H = 38,
          EDAY_H = 44, EROW_H = 118, EROW_EMPTY_H = 48, EDIV_H = 36, EFOOTER_H = 64, EBOTTOM = 18;

      function rr(ctx, x, y, w, h, r) {
        var rad = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rad, y);
        ctx.arcTo(x + w, y, x + w, y + h, rad);
        ctx.arcTo(x + w, y + h, x, y + h, rad);
        ctx.arcTo(x, y + h, x, y, rad);
        ctx.arcTo(x, y, x + w, y, rad);
        ctx.closePath();
      }
      function drawIconCanvas(ctx, icon, x, y, size, color, lineWidth) {
        var paths = ICON_PATHS[icon] || ICON_PATHS.activity;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(size / 24, size / 24);
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        paths.forEach(function (d) { ctx.stroke(new Path2D(d)); });
        ctx.restore();
      }
      function fitFont(ctx, text, maxWidth, base, weight) {
        var size = base;
        while (size > 10) {
          ctx.font = weight + " " + size + 'px "Be Vietnam Pro", system-ui, sans-serif';
          if (ctx.measureText(text).width <= maxWidth) break;
          size -= 1;
        }
        return size;
      }

      function exportPng() {
        var btn = document.getElementById("btnExport");
        btn.disabled = true;
        btn.textContent = "Đang tạo ảnh…";
        var done = function () { btn.disabled = false; btn.textContent = "Xuất ảnh PNG"; };

        var finishFonts = Promise.resolve();
        if (document.fonts) {
          finishFonts = Promise.all([
            document.fonts.load('400 16px "Be Vietnam Pro"'),
            document.fonts.load('600 16px "Be Vietnam Pro"'),
            document.fonts.load('700 16px "Be Vietnam Pro"'),
            document.fonts.load('800 18px "Be Vietnam Pro"'),
            document.fonts.load('900 24px "Be Vietnam Pro"'),
            document.fonts.ready
          ]).catch(function () {});
        }

        finishFonts.then(function () {
          try {
            var rows = buildRows(doc.slots);
            var byCell = {};
            doc.classes.forEach(function (c) {
              var key = c.day + ":" + c.slotId;
              if (!(key in byCell)) byCell[key] = c;
            });
            function isSlotEmpty(slotId) {
              for (var cd = 0; cd < 7; cd++) {
                if (byCell[cd + ":" + slotId]) return false;
              }
              return true;
            }
            var gridH = EHEADER_H + EDATE_H + EDAY_H;
            rows.forEach(function (r) {
              if (r.type === "divider") {
                gridH += EDIV_H;
              } else {
                gridH += isSlotEmpty(r.slot.id) ? EROW_EMPTY_H : EROW_H;
              }
            });

            var hasFooterQr = doc.qr && doc.qr.enabled && doc.qr.url && doc.qr.position === "footer";
            var hasHeaderQr = doc.qr && doc.qr.enabled && doc.qr.url && doc.qr.position === "header";
            var footerH = hasFooterQr ? 76 : 64;
            var footerMargin = 10;
            var H = gridH + footerMargin + footerH;

            var SCALE = 1.5;
            var canvas = document.createElement("canvas");
            canvas.width = EW * SCALE;
            canvas.height = H * SCALE;
            var ctx = canvas.getContext("2d");
            if (!ctx) throw new Error("no canvas");
            ctx.scale(SCALE, SCALE);

            var grad = ctx.createLinearGradient(0, 0, EW, H);
            grad.addColorStop(0, "#0d47b8");
            grad.addColorStop(0.55, "#0a3590");
            grad.addColorStop(1, "#051f56");
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, EW, H);

            ctx.fillStyle = "rgba(255,255,255,0.05)";
            ctx.beginPath();
            ctx.moveTo(EW * 0.55, 0);
            ctx.lineTo(EW, 0);
            ctx.lineTo(EW * 0.8, EHEADER_H + EDATE_H + EDAY_H);
            ctx.lineTo(EW * 0.4, EHEADER_H + EDATE_H + EDAY_H);
            ctx.closePath();
            ctx.fill();

            var gridX = EPAD + ETIME_W;
            var gridW = EW - EPAD * 2 - ETIME_W;
            var colW = gridW / 7;

            // Header left icon
            drawIconCanvas(ctx, "strength", EPAD + 26, 38, 62, "#ffffff", 1.7);

            // Header right
            if (hasHeaderQr) {
              var hQrW = 236, hQrH = 72;
              var hQrX = EW - EPAD - hQrW - 8;
              var hQrY = (EHEADER_H - hQrH) / 2;
              ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
              rr(ctx, hQrX, hQrY, hQrW, hQrH, 8);
              ctx.fill();
              ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
              ctx.lineWidth = 1;
              ctx.stroke();

              var hThumbSize = 58;
              var hThumbX = hQrX + 7;
              var hThumbY = hQrY + (hQrH - hThumbSize) / 2;
              rr(ctx, hThumbX, hThumbY, hThumbSize, hThumbSize, 6);
              ctx.fillStyle = "#ffffff";
              ctx.fill();
              drawQrDirect(ctx, doc.qr.url, hThumbX + 2, hThumbY + 2, hThumbSize - 4, 1);

              var hTextX = hThumbX + hThumbSize + 8;
              ctx.fillStyle = "#ffffff";
              ctx.textAlign = "left";
              ctx.font = '800 13px "Be Vietnam Pro", system-ui, sans-serif';
              ctx.fillText(doc.qr.title || "QUÉT MÃ ĐĂNG KÝ", hTextX, hQrY + 26);
              ctx.fillStyle = "#7dd3fc";
              ctx.font = '600 11px "Be Vietnam Pro", system-ui, sans-serif';
              ctx.fillText(doc.qr.subtitle || "Zalo / Tư vấn", hTextX, hQrY + 48);
            } else {
              drawIconCanvas(ctx, "flow", EW - EPAD - 128, 41, 56, "#ffffff", 1.7);
              drawIconCanvas(ctx, "strength", EW - EPAD - 64, 38, 62, "#ffffff", 1.7);
            }

            // Title
            ctx.fillStyle = "#ffffff";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            var maxTitleW = hasHeaderQr ? (EW - 560) : (EW - 260);
            fitFont(ctx, doc.title, maxTitleW, 76, 900);
            ctx.fillText(doc.title, EW / 2, EHEADER_H / 2 + 2);

            // Date row
            var y = EHEADER_H, d, x;
            for (d = 0; d < 7; d++) {
              x = gridX + d * colW;
              ctx.fillStyle = "#2b2b30";
              ctx.fillRect(x + 1, y, colW - 2, EDATE_H);
              ctx.fillStyle = "#ffffff";
              ctx.font = '700 17px "Be Vietnam Pro", system-ui, sans-serif';
              ctx.fillText(dayLabel(doc.weekStart, d), x + colW / 2, y + EDATE_H / 2 + 1);
            }
            y += EDATE_H;

            // Day names row
            for (d = 0; d < 7; d++) {
              x = gridX + d * colW;
              ctx.fillStyle = "#1d4ed8";
              rr(ctx, x + 1, y, colW - 2, EDAY_H, 8);
              ctx.fill();
              ctx.fillStyle = "#ffffff";
              ctx.font = '800 18px "Be Vietnam Pro", system-ui, sans-serif';
              ctx.fillText(DAY_NAMES[d], x + colW / 2, y + EDAY_H / 2 + 1);
            }
            y += EDAY_H;

            // Slots & Divider rows
            rows.forEach(function (row) {
              if (row.type === "divider") {
                ctx.fillStyle = "#c8102e";
                ctx.fillRect(EPAD, y, EW - EPAD * 2, EDIV_H);
                ctx.fillStyle = "#ffffff";
                ctx.font = '800 19px "Be Vietnam Pro", system-ui, sans-serif';
                ctx.textAlign = "center";
                ctx.fillText("LỚP TỐI / EVENING CLASSES", EW / 2, y + EDIV_H / 2 + 1);
                y += EDIV_H;
                return;
              }
              var slot = row.slot;
              var isRowEmpty = isSlotEmpty(slot.id);
              var rowH = isRowEmpty ? EROW_EMPTY_H : EROW_H;
              ctx.fillStyle = "#2b2b30";
              ctx.fillRect(EPAD, y + 1, ETIME_W - 2, rowH - 2);
              ctx.textAlign = "center";
              if (isRowEmpty) {
                ctx.fillStyle = "#cbd5e1";
                ctx.font = '700 14px "Be Vietnam Pro", system-ui, sans-serif';
                ctx.fillText(fmtTime(slot.start), EPAD + ETIME_W / 2 - 1, y + rowH / 2 - 9);
                ctx.fillText(fmtTime(slot.end), EPAD + ETIME_W / 2 - 1, y + rowH / 2 + 10);
              } else {
                ctx.fillStyle = "#ffffff";
                ctx.font = '800 24px "Be Vietnam Pro", system-ui, sans-serif';
                ctx.fillText(fmtTime(slot.start), EPAD + ETIME_W / 2 - 1, y + rowH / 2 - 15);
                ctx.fillText(fmtTime(slot.end), EPAD + ETIME_W / 2 - 1, y + rowH / 2 + 17);
              }
              for (var dd = 0; dd < 7; dd++) {
                var cx = gridX + dd * colW;
                var cls = byCell[dd + ":" + slot.id] || null;
                ctx.fillStyle = cls ? "#ffffff" : "#e2e8f0";
                ctx.fillRect(cx + 1, y + 1, colW - 2, rowH - 2);
                if (!cls) continue;
                var chipX = cx + 8, chipY = y + 10, chipW = colW - 16, chipH = 36;
                ctx.fillStyle = "#26262b";
                rr(ctx, chipX, chipY, chipW, chipH, 7);
                ctx.fill();
                ctx.fillStyle = cls.color;
                rr(ctx, chipX, chipY, 34, chipH, 7);
                ctx.fill();
                ctx.fillStyle = cls.color;
                ctx.fillRect(chipX + 27, chipY, 7, chipH);
                drawIconCanvas(ctx, cls.icon, chipX + 5, chipY + 6, 24, "#ffffff", 2);
                ctx.fillStyle = "#ffffff";
                ctx.textAlign = "left";
                fitFont(ctx, cls.name, chipW - 44, 16, 800);
                ctx.fillText(cls.name, chipX + 41, chipY + chipH / 2 + 1);
                ctx.textAlign = "center";
                ctx.fillStyle = "#1c1c1e";
                ctx.font = '600 15px "Be Vietnam Pro", system-ui, sans-serif';
                ctx.fillText(fmtTime(cls.start) + " - " + fmtTime(cls.end), cx + colW / 2, chipY + chipH + 20);
                ctx.font = '500 14px "Be Vietnam Pro", system-ui, sans-serif';
                ctx.fillText(cls.trainer, cx + colW / 2, chipY + chipH + 42);
              }
              y += rowH;
            });

            // Footer
            var fy = gridH + footerMargin;
            ctx.fillStyle = "#000000";
            ctx.fillRect(0, fy, EW, footerH);

            var addrText = "ĐỊA CHỈ: " + doc.address;
            var phoneText = doc.phoneNote ? "SĐT: " + doc.phone + " (" + doc.phoneNote + ")" : "SĐT: " + doc.phone;

            if (hasFooterQr) {
              var fQrW = 236, fQrH = 62;
              var fQrX = EW - EPAD - fQrW;
              var fQrY = fy + (footerH - fQrH) / 2;

              ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
              rr(ctx, fQrX, fQrY, fQrW, fQrH, 8);
              ctx.fill();
              ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
              ctx.lineWidth = 1;
              ctx.stroke();

              var fThumbSize = 52;
              var fThumbX = fQrX + 5;
              var fThumbY = fQrY + (fQrH - fThumbSize) / 2;
              rr(ctx, fThumbX, fThumbY, fThumbSize, fThumbSize, 6);
              ctx.fillStyle = "#ffffff";
              ctx.fill();
              drawQrDirect(ctx, doc.qr.url, fThumbX + 2, fThumbY + 2, fThumbSize - 4, 1);

              var fTextX = fThumbX + fThumbSize + 8;
              ctx.fillStyle = "#ffffff";
              ctx.textAlign = "left";
              ctx.font = '800 13px "Be Vietnam Pro", system-ui, sans-serif';
              ctx.fillText(doc.qr.title || "QUÉT MÃ ĐĂNG KÝ", fTextX, fQrY + 23);
              ctx.fillStyle = "#7dd3fc";
              ctx.font = '600 11px "Be Vietnam Pro", system-ui, sans-serif';
              ctx.fillText(doc.qr.subtitle || "Zalo / Tư vấn", fTextX, fQrY + 42);

              var availW = fQrX - EPAD - 24;
              var addrW = availW * 0.62;
              var phoneW = availW * 0.36;

              ctx.fillStyle = "#ffffff";
              ctx.textAlign = "left";
              fitFont(ctx, addrText, addrW, 19, 800);
              ctx.fillText(addrText, EPAD, fy + footerH / 2);

              fitFont(ctx, phoneText, phoneW, 19, 800);
              ctx.fillText(phoneText, EPAD + addrW + 16, fy + footerH / 2);
            } else {
              ctx.fillStyle = "#ffffff";
              ctx.textAlign = "left";
              fitFont(ctx, addrText, EW * 0.62, 21, 800);
              ctx.fillText(addrText, EPAD, fy + footerH / 2);

              ctx.textAlign = "right";
              fitFont(ctx, phoneText, EW * 0.34, 21, 800);
              ctx.fillText(phoneText, EW - EPAD, fy + footerH / 2);
            }

            var dlName = "lich-lop-group-nacy-" + (doc.weekStart || "tuan") + ".png";
            downloadCanvasPng(canvas, dlName, "Đã xuất ảnh PNG thành công! Đang tải về...", done);
          } catch (err) {
            showNotice("Không xuất được ảnh PNG: " + (err.message || "Lỗi không xác định"));
            done();
          }
        });
      }


      // =====================================================================
      // Attendance & Payment Management (Điểm danh & Thu tiền)
      // =====================================================================
      var currentTab = "poster"; // "poster" | "attendance"
      var selectedAttDay = 0;    // 0 = Thứ Hai, ..., 6 = Chủ Nhật
      var selectedAttSlot = "all"; // "all" | specific slotId

      function switchTab(tab) {
        currentTab = tab;
        var tabPoster = document.getElementById("tabBtnSchedule");
        var tabAtt = document.getElementById("tabBtnAttendance");
        var viewPoster = document.getElementById("viewPoster");
        var viewAtt = document.getElementById("viewAttendance");
        var tbPoster = document.getElementById("toolbarPosterControls");
        var hint = document.getElementById("posterToolbarHint");

        if (tab === "attendance") {
          tabPoster.classList.remove("active");
          tabAtt.classList.add("active");
          viewPoster.hidden = true;
          viewAtt.hidden = false;
          if (tbPoster) tbPoster.style.display = "none";
          if (hint) hint.textContent = "Bảng điểm danh & thu tiền: chọn thứ trong tuần, đánh dấu người tham gia lớp (✓) và người đã đóng tiền. Mọi thay đổi tự lưu trên trình duyệt.";
          renderAttendance();
        } else {
          tabPoster.classList.add("active");
          tabAtt.classList.remove("active");
          viewPoster.hidden = false;
          viewAtt.hidden = true;
          if (tbPoster) tbPoster.style.display = "";
          if (hint) hint.textContent = "Kéo thẻ lớp sang ô khác để đổi lịch (giờ lớp tự động khớp theo khung giờ mới, ô có lớp sẽ hoán đổi) • Nhấn vào lớp để sửa • Ô trống: nhấn “+ Thêm lớp”. Mọi thay đổi tự lưu trên trình duyệt này.";
          updateScale();
        }
      }

      function getDayClasses(dayIndex) {
        var dayCls = doc.classes.filter(function (c) { return c.day === dayIndex; });
        var slotMap = {};
        doc.slots.forEach(function (s, i) { slotMap[s.id] = i; });
        dayCls.sort(function (a, b) {
          var sa = slotMap[a.slotId] !== undefined ? slotMap[a.slotId] : 999;
          var sb = slotMap[b.slotId] !== undefined ? slotMap[b.slotId] : 999;
          return sa - sb;
        });
        return dayCls;
      }

      function getAttKey(dayIndex) {
        return doc.weekStart + "_" + dayIndex;
      }

      function getAttRecords(dayIndex) {
        if (!doc.attendance) doc.attendance = {};
        var key = getAttKey(dayIndex);
        if (!doc.attendance[key]) {
          doc.attendance[key] = [];
        }
        return doc.attendance[key];
      }

      function renderAttendance() {
        var container = document.getElementById("attendanceContainer");
        if (!container) return;

        var dayCls = getDayClasses(selectedAttDay);
        var records = getAttRecords(selectedAttDay);
        var dayDateStr = dayLabel(doc.weekStart, selectedAttDay);
        var fullDayName = DAY_NAMES[selectedAttDay];

        // Determine which class columns to show
        var activeCols = [];
        if (selectedAttSlot === "all") {
          activeCols = dayCls;
        } else {
          activeCols = dayCls.filter(function (c) { return c.slotId === selectedAttSlot; });
        }

        // Subtitle listing classes
        var classNamesList = dayCls.map(function (c) {
          return c.name + " " + fmtTime(c.start);
        }).join(" • ");
        if (!classNamesList) classNamesList = "Không có lớp trong lịch của ngày này";

        // Build Day pills HTML
        var dayPillsHTML = DAY_NAMES.map(function (dn, idx) {
          var isActive = idx === selectedAttDay;
          var dLabel = dayLabel(doc.weekStart, idx);
          var count = doc.classes.filter(function (c) { return c.day === idx; }).length;
          return '<button type="button" class="day-pill' + (isActive ? " active" : "") + '" data-att-day="' + idx + '">' +
            dn + ' <span class="pill-date">' + dLabel + ' (' + count + ' lớp)</span></button>';
        }).join("");

        // Build Class filter options
        var slotOptionsHTML = '<option value="all">Tất cả lớp trong ngày (' + dayCls.length + ' lớp - Bảng tổng hợp)</option>' +
          dayCls.map(function (c) {
            return '<option value="' + esc(c.slotId) + '"' + (selectedAttSlot === c.slotId ? " selected" : "") + '>' +
              esc(c.name) + " (" + esc(fmtTime(c.start)) + " - " + esc(fmtTime(c.end)) + " • HLV " + esc(c.trainer) + ")</option>";
          }).join("");

        // Stats calculation
        var classCounts = {};
        dayCls.forEach(function (c) { classCounts[c.slotId] = 0; });
        var multiClassCount = 0;
        var paidCount = 0;

        records.forEach(function (r) {
          var attendedCount = 0;
          dayCls.forEach(function (c) {
            if (r.classes && r.classes[c.slotId]) {
              classCounts[c.slotId]++;
              attendedCount++;
            }
          });
          if (attendedCount >= 2) multiClassCount++;
          if (r.paid) paidCount++;
        });

        var totalMembers = records.length;
        var unpaidCount = totalMembers - paidCount;

        // Build Table Rows
        var tableRowsHTML = "";
        if (records.length === 0) {
          tableRowsHTML = '<tr><td colspan="' + (activeCols.length + 4) + '" style="padding:24px; text-align:center; color:#64748b; font-size:15px;">' +
            'Chưa có học viên nào trong danh sách ngày ' + esc(fullDayName) + '.<br>Hãy nhập tên bên trên hoặc nhấn <b>"📋 Nhập danh sách nhanh"</b> để thêm ngay!</td></tr>';
        } else {
          records.forEach(function (rec, rIdx) {
            var attendedInDay = 0;
            dayCls.forEach(function (c) {
              if (rec.classes && rec.classes[c.slotId]) attendedInDay++;
            });
            var isMulti = attendedInDay >= 2;

            tableRowsHTML += '<tr class="' + (isMulti ? "row-multi" : "") + '">' +
              '<td class="cell-num">' + (rIdx + 1) + '</td>' +
              '<td class="cell-name">' + esc(rec.name) + '</td>';

            // Class check columns
            activeCols.forEach(function (colCls) {
              var isChecked = !!(rec.classes && rec.classes[colCls.slotId]);
              tableRowsHTML += '<td>' +
                '<button type="button" class="att-check-btn ' + (isChecked ? "checked" : "unchecked") + '" ' +
                'data-toggle-att="' + esc(rec.id) + '" data-col-slot="' + esc(colCls.slotId) + '" ' +
                'aria-label="' + esc(rec.name) + ' tham gia ' + esc(colCls.name) + '">' +
                (isChecked ? "✓" : "—") + '</button></td>';
            });

            // Paid column
            tableRowsHTML += '<td>' +
              '<button type="button" class="att-pay-btn ' + (rec.paid ? "paid" : "unpaid") + '" ' +
              'data-toggle-pay="' + esc(rec.id) + '" aria-label="Trạng thái thanh toán của ' + esc(rec.name) + '">' +
              (rec.paid ? "✓ Đã đóng" : "Chưa đóng") + '</button></td>';

            // Delete action
            tableRowsHTML += '<td>' +
              '<button type="button" class="att-del-btn" data-del-member="' + esc(rec.id) + '" title="Xóa khỏi danh sách ngày này">✕</button>' +
              '</td></tr>';
          });
        }

        // Summary breakdowns
        var classSummaryStr = activeCols.map(function (c) {
          return c.name + ": " + (classCounts[c.slotId] || 0) + " người";
        }).join(" • ");

        // Full HTML
        var html =
          '<div class="att-toolbar">' +
          '<div class="att-row-top">' +
          '<div class="day-pills">' + dayPillsHTML + '</div>' +
          '<div class="att-actions">' +
          '<button type="button" class="tbtn" id="btnQuickPaste">📋 Nhập danh sách nhanh</button>' +
          '<button type="button" class="tbtn" id="btnCopyZalo">💬 Sao chép tin nhắn Zalo</button>' +
          '<button type="button" class="export-btn" id="btnExportAttPng">Xuất ảnh danh sách (PNG)</button>' +
          '</div></div>' +
          '<div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">' +
          '<div style="display:flex; align-items:center; gap:8px;">' +
          '<label class="flabel" for="attSlotFilter" style="margin:0; color:#cbd5e1; font-weight:700;">Xem theo lớp:</label>' +
          '<select id="attSlotFilter" class="finput" style="width:auto; min-width:240px; height:36px; padding:0 8px; font-weight:600;">' +
          slotOptionsHTML + '</select></div>' +
          '<div style="display:flex; align-items:center; gap:6px;">' +
          '<button type="button" class="btn btn-soft" id="btnMarkAllPaid" style="font-size:12px; padding:6px 10px;">✓ Tất cả đã đóng tiền</button>' +
          '<button type="button" class="btn btn-soft" id="btnMarkAllUnpaid" style="font-size:12px; padding:6px 10px;">Đặt lại chưa đóng</button>' +
          '</div></div></div>' +

          '<div class="att-card" id="attCardCapture">' +
          '<div class="att-header">' +
          '<h1 class="att-title">DANH SÁCH ĐĂNG KÝ LỚP</h1>' +
          '<p class="att-subtitle">' + esc(classNamesList) + " • " + esc(fullDayName) + " (" + esc(dayDateStr) + ")" + '</p>' +
          '</div>' +

          '<div class="att-add-bar no-print">' +
          '<input type="text" class="att-add-input" id="attNewName" placeholder="Nhập tên học viên mới... (Nhấn Enter để thêm)" list="savedMembersList" />' +
          '<datalist id="savedMembersList">' +
          (doc.savedMembers || []).map(function (m) { return '<option value="' + esc(m) + '">'; }).join("") +
          '</datalist>' +
          '<button type="button" class="btn btn-primary" id="btnAttAddMember" style="height:38px; white-space:nowrap;">+ Thêm học viên</button>' +
          '</div>' +

          '<div class="att-table-wrap">' +
          '<table class="att-table">' +
          '<thead><tr>' +
          '<th class="col-num">#</th>' +
          '<th class="col-name">Tên</th>' +
          activeCols.map(function (c) {
            return '<th class="col-class">' + esc(c.name) + '<br><span style="font-size:11px; opacity:0.9; font-weight:600;">' + esc(fmtTime(c.start)) + "</span></th>";
          }).join("") +
          '<th class="col-pay">Đã đóng tiền</th>' +
          '<th class="col-action no-print">✕</th>' +
          '</tr></thead>' +
          '<tbody>' + tableRowsHTML + '</tbody>' +
          '</table></div>' +

          '<div class="att-summary-box">' +
          (multiClassCount > 0
            ? '<div class="att-legend"><span class="att-legend-box"></span> = học cả hai lớp (' + multiClassCount + ' người)</div>'
            : '') +
          '<div class="att-totals">' +
          '<div>' + (classSummaryStr ? esc(classSummaryStr) + " • " : "") + '<b>Tổng: ' + totalMembers + ' người</b></div>' +
          '<div class="att-pay-totals">💰 Đã đóng tiền: ' + paidCount + '/' + totalMembers + ' người (' + (totalMembers ? Math.round(paidCount * 100 / totalMembers) : 0) + '%)' +
          (unpaidCount > 0 ? ' • Chưa đóng: <span style="color:#dc2626;">' + unpaidCount + ' người</span>' : '') +
          '</div></div></div></div>';

        container.innerHTML = html;
        wireAttendanceEvents();
      }

      function wireAttendanceEvents() {
        // Day pills
        var pills = document.querySelectorAll("[data-att-day]");
        Array.prototype.forEach.call(pills, function (btn) {
          btn.addEventListener("click", function () {
            selectedAttDay = Number(btn.getAttribute("data-att-day"));
            selectedAttSlot = "all";
            renderAttendance();
          });
        });

        // Slot filter
        var slotFilter = document.getElementById("attSlotFilter");
        if (slotFilter) {
          slotFilter.addEventListener("change", function () {
            selectedAttSlot = slotFilter.value;
            renderAttendance();
          });
        }

        // Toggle class attendance checkmark
        var checkBtns = document.querySelectorAll("[data-toggle-att]");
        Array.prototype.forEach.call(checkBtns, function (btn) {
          btn.addEventListener("click", function () {
            var memberId = btn.getAttribute("data-toggle-att");
            var slotId = btn.getAttribute("data-col-slot");
            var records = getAttRecords(selectedAttDay);
            var rec = records.find(function (r) { return r.id === memberId; });
            if (rec) {
              if (!rec.classes) rec.classes = {};
              rec.classes[slotId] = !rec.classes[slotId];
              renderAttendance();
              scheduleSave();
            }
          });
        });

        // Toggle paid status
        var payBtns = document.querySelectorAll("[data-toggle-pay]");
        Array.prototype.forEach.call(payBtns, function (btn) {
          btn.addEventListener("click", function () {
            var memberId = btn.getAttribute("data-toggle-pay");
            var records = getAttRecords(selectedAttDay);
            var rec = records.find(function (r) { return r.id === memberId; });
            if (rec) {
              rec.paid = !rec.paid;
              renderAttendance();
              scheduleSave();
            }
          });
        });

        // Delete member
        var delBtns = document.querySelectorAll("[data-del-member]");
        Array.prototype.forEach.call(delBtns, function (btn) {
          btn.addEventListener("click", function () {
            var memberId = btn.getAttribute("data-del-member");
            var key = getAttKey(selectedAttDay);
            doc.attendance[key] = doc.attendance[key].filter(function (r) { return r.id !== memberId; });
            renderAttendance();
            scheduleSave();
          });
        });

        // Add member input & button
        var newNameInput = document.getElementById("attNewName");
        var btnAddMember = document.getElementById("btnAttAddMember");
        function doAdd() {
          var name = newNameInput.value.trim();
          if (!name) return;
          var records = getAttRecords(selectedAttDay);
          var dayCls = getDayClasses(selectedAttDay);
          var initialClasses = {};
          if (selectedAttSlot !== "all") {
            initialClasses[selectedAttSlot] = true;
          } else if (dayCls.length > 0) {
            initialClasses[dayCls[0].slotId] = true;
          }
          records.push({
            id: uid(),
            name: name,
            classes: initialClasses,
            paid: false,
            note: ""
          });
          // Also save to savedMembers directory
          if (!doc.savedMembers) doc.savedMembers = [];
          if (doc.savedMembers.indexOf(name) === -1) {
            doc.savedMembers.push(name);
          }
          newNameInput.value = "";
          renderAttendance();
          scheduleSave();
          showNotice("Đã thêm học viên " + name);
        }
        if (btnAddMember) btnAddMember.addEventListener("click", doAdd);
        if (newNameInput) {
          newNameInput.addEventListener("keydown", function (e) {
            if (e.key === "Enter") { e.preventDefault(); doAdd(); }
          });
        }

        // Quick batch paste
        var btnQuick = document.getElementById("btnQuickPaste");
        if (btnQuick) btnQuick.addEventListener("click", openQuickPasteModal);

        // Mark all paid / unpaid
        var btnAllPaid = document.getElementById("btnMarkAllPaid");
        if (btnAllPaid) {
          btnAllPaid.addEventListener("click", function () {
            var records = getAttRecords(selectedAttDay);
            records.forEach(function (r) { r.paid = true; });
            renderAttendance();
            scheduleSave();
            showNotice("Đã đánh dấu tất cả học viên đã đóng tiền.");
          });
        }
        var btnAllUnpaid = document.getElementById("btnMarkAllUnpaid");
        if (btnAllUnpaid) {
          btnAllUnpaid.addEventListener("click", function () {
            var records = getAttRecords(selectedAttDay);
            records.forEach(function (r) { r.paid = false; });
            renderAttendance();
            scheduleSave();
            showNotice("Đã đặt lại trạng thái chưa đóng tiền.");
          });
        }

        // Copy Zalo text
        var btnCopyZalo = document.getElementById("btnCopyZalo");
        if (btnCopyZalo) btnCopyZalo.addEventListener("click", copyAttendanceZalo);

        // Export attendance PNG
        var btnExportAttPng = document.getElementById("btnExportAttPng");
        if (btnExportAttPng) btnExportAttPng.addEventListener("click", exportAttendancePng);
      }

      function openQuickPasteModal() {
        var dayName = DAY_NAMES[selectedAttDay];
        var dayDateStr = dayLabel(doc.weekStart, selectedAttDay);
        var body =
          '<p class="hint-text">Dán danh sách tên học viên bên dưới (mỗi người 1 dòng, ví dụ sao chép trực tiếp từ tin nhắn Zalo/Messenger):</p>' +
          '<div class="field">' +
          '<textarea id="pasteNamesArea" class="finput" style="height:180px; font-family:inherit; font-size:14px; line-height:1.5;" placeholder="Leo Do&#10;Sương Trần&#10;Nga Ho&#10;Tung P..."></textarea>' +
          '</div>' +
          '<div class="field">' +
          '<label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-size:14px; font-weight:600;">' +
          '<input type="checkbox" id="pasteCheckFirst" checked style="width:18px; height:18px;" />' +
          'Tự động tích tham gia lớp đang chọn' +
          '</label></div>' +
          '<div class="right-actions">' +
          '<button type="button" class="btn btn-ghost" id="btnPasteCancel">Hủy</button>' +
          '<button type="button" class="btn btn-primary" id="btnPasteSubmit">Thêm danh sách</button>' +
          '</div>';

        modalShell("Nhập nhanh danh sách học viên - " + dayName + " (" + dayDateStr + ")", body);

        document.getElementById("btnPasteCancel").addEventListener("click", closeModal);
        document.getElementById("btnPasteSubmit").addEventListener("click", function () {
          var text = document.getElementById("pasteNamesArea").value;
          var autoCheck = document.getElementById("pasteCheckFirst").checked;
          var lines = text.split("\n").map(function (l) {
            // Remove leading numbering like "1. ", "1/ ", "- "
            return l.replace(/^(\d+[\.\/\-\)]|[-*•])\s*/, "").trim();
          }).filter(function (l) { return l.length > 0; });

          if (lines.length === 0) {
            closeModal();
            return;
          }

          var records = getAttRecords(selectedAttDay);
          var dayCls = getDayClasses(selectedAttDay);
          var defaultClasses = {};
          if (autoCheck) {
            if (selectedAttSlot !== "all") {
              defaultClasses[selectedAttSlot] = true;
            } else if (dayCls.length > 0) {
              defaultClasses[dayCls[0].slotId] = true;
            }
          }

          var addedCount = 0;
          lines.forEach(function (name) {
            records.push({
              id: uid(),
              name: name,
              classes: JSON.parse(JSON.stringify(defaultClasses)),
              paid: false,
              note: ""
            });
            if (!doc.savedMembers) doc.savedMembers = [];
            if (doc.savedMembers.indexOf(name) === -1) doc.savedMembers.push(name);
            addedCount++;
          });

          closeModal();
          renderAttendance();
          scheduleSave();
          showNotice("Đã thêm thành công " + addedCount + " học viên vào danh sách!");
        });
      }

      function buildAttendanceText() {
        var dayCls = getDayClasses(selectedAttDay);
        var records = getAttRecords(selectedAttDay);
        var dayDateStr = dayLabel(doc.weekStart, selectedAttDay);
        var fullDayName = DAY_NAMES[selectedAttDay];

        var classNamesList = dayCls.map(function (c) {
          return c.name + " " + fmtTime(c.start);
        }).join(" • ");

        var txt = "DANH SÁCH ĐĂNG KÝ LỚP\n";
        txt += (classNamesList ? classNamesList + "\n" : "");
        txt += fullDayName + " (" + dayDateStr + ")\n";
        txt += "----------------------------------------\n";

        var classCounts = {};
        dayCls.forEach(function (c) { classCounts[c.slotId] = 0; });
        var paidCount = 0;

        records.forEach(function (r, idx) {
          var attMarks = [];
          dayCls.forEach(function (c) {
            if (r.classes && r.classes[c.slotId]) {
              attMarks.push(c.name + " ✓");
              classCounts[c.slotId]++;
            }
          });
          if (r.paid) paidCount++;
          var attStr = attMarks.length > 0 ? attMarks.join(" | ") : "Chưa tích lớp";
          var payStr = r.paid ? "[ĐÃ ĐÓNG]" : "[CHƯA ĐÓNG]";
          txt += (idx + 1) + ". " + r.name + ": " + attStr + " " + payStr + "\n";
        });

        txt += "----------------------------------------\n";
        var cSum = dayCls.map(function (c) {
          return c.name + ": " + (classCounts[c.slotId] || 0) + " người";
        }).join(" • ");
        txt += "📊 " + (cSum ? cSum + " • " : "") + "Tổng: " + records.length + " người\n";
        txt += "💰 Đã đóng tiền: " + paidCount + "/" + records.length + " người";
        return txt;
      }

      function copyAttendanceZalo() {
        var text = buildAttendanceText();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            showNotice("Đã sao chép danh sách điểm danh để gửi Zalo!");
          }).catch(function () {
            promptCopy(text);
          });
        } else {
          promptCopy(text);
        }
      }

      function promptCopy(text) {
        var area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();
        try {
          document.execCommand("copy");
          showNotice("Đã sao chép danh sách để gửi Zalo!");
        } catch (e) {
          showNotice("Không sao chép tự động được — hãy sao chép từ cửa sổ.");
        }
        document.body.removeChild(area);
      }

      // =====================================================================
      // Export Attendance Card PNG (matching sample graphic card)
      // =====================================================================
      function exportAttendancePng() {
        var btn = document.getElementById("btnExportAttPng");
        if (btn) { btn.disabled = true; btn.textContent = "Đang tạo ảnh…"; }
        var done = function () { if (btn) { btn.disabled = false; btn.textContent = "Xuất ảnh danh sách (PNG)"; } };

        var finishFonts = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
        finishFonts.then(function () {
          try {
            var dayCls = getDayClasses(selectedAttDay);
            var records = getAttRecords(selectedAttDay);
            var dayDateStr = dayLabel(doc.weekStart, selectedAttDay);
            var fullDayName = DAY_NAMES[selectedAttDay];

            var activeCols = selectedAttSlot === "all" ? dayCls : dayCls.filter(function (c) { return c.slotId === selectedAttSlot; });

            var classNamesList = dayCls.map(function (c) {
              return c.name + " " + fmtTime(c.start);
            }).join(" • ");

            // Canvas layout constants
            var CW = 880;
            var CPAD = 36;
            var headerH = 100;
            var tableHeadH = 46;
            var rowH = 38;
            var summaryH = 110;
            var CH = headerH + tableHeadH + Math.max(records.length, 1) * rowH + summaryH + CPAD;

            var SCALE = 2; // Retina sharpness
            var cv = document.createElement("canvas");
            cv.width = CW * SCALE;
            cv.height = CH * SCALE;
            var ctx = cv.getContext("2d");
            if (!ctx) throw new Error("no canvas context");
            ctx.scale(SCALE, SCALE);

            // Card background
            ctx.fillStyle = "#ffffff";
            rr(ctx, 0, 0, CW, CH, 20);
            ctx.fill();

            // Header Title
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "#000000";
            ctx.font = '900 28px "Be Vietnam Pro", system-ui, sans-serif';
            ctx.fillText("DANH SÁCH ĐĂNG KÝ LỚP", CW / 2, 44);

            ctx.fillStyle = "#64748b";
            ctx.font = '600 16px "Be Vietnam Pro", system-ui, sans-serif';
            var subText = (classNamesList || "Lớp học") + " • " + fullDayName + " (" + dayDateStr + ")";
            fitFont(ctx, subText, CW - CPAD * 2, 16, 600);
            ctx.fillText(subText, CW / 2, 76);

            // Table Header
            var tableY = headerH;
            var tableW = CW - CPAD * 2;
            var colNumW = 44;
            var colPayW = 140;
            var numClassCols = activeCols.length;
            var classColW = numClassCols > 0 ? Math.min(130, (tableW - colNumW - colPayW) * 0.45 / numClassCols) : 0;
            var colNameW = tableW - colNumW - colPayW - (classColW * numClassCols);

            // Table header background
            ctx.fillStyle = "#0a3590";
            rr(ctx, CPAD, tableY, tableW, tableHeadH, 6);
            ctx.fill();

            ctx.fillStyle = "#ffffff";
            ctx.font = '800 15px "Be Vietnam Pro", system-ui, sans-serif';

            // #
            ctx.fillText("#", CPAD + colNumW / 2, tableY + tableHeadH / 2);

            // Tên
            ctx.textAlign = "left";
            ctx.fillText("Tên", CPAD + colNumW + 14, tableY + tableHeadH / 2);

            // Class column headers
            ctx.textAlign = "center";
            var curX = CPAD + colNumW + colNameW;
            activeCols.forEach(function (col) {
              ctx.font = '800 14px "Be Vietnam Pro", system-ui, sans-serif';
              ctx.fillText(col.name + " " + fmtTime(col.start), curX + classColW / 2, tableY + tableHeadH / 2);
              curX += classColW;
            });

            // Paid header
            ctx.font = '800 14px "Be Vietnam Pro", system-ui, sans-serif';
            ctx.fillText("Đã đóng tiền", curX + colPayW / 2, tableY + tableHeadH / 2);

            // Table Rows
            var y = tableY + tableHeadH;
            var classCounts = {};
            activeCols.forEach(function (c) { classCounts[c.slotId] = 0; });
            var multiClassCount = 0;
            var paidCount = 0;

            records.forEach(function (rec, idx) {
              var attendedCount = 0;
              dayCls.forEach(function (c) {
                if (rec.classes && rec.classes[c.slotId]) attendedCount++;
              });
              var isMulti = attendedCount >= 2;
              if (isMulti) multiClassCount++;
              if (rec.paid) paidCount++;

              // Row background
              if (isMulti) {
                ctx.fillStyle = "#fef08a"; // Soft yellow matching sample
                ctx.fillRect(CPAD, y, tableW, rowH);
              } else if (idx % 2 === 1) {
                ctx.fillStyle = "#f8fafc";
                ctx.fillRect(CPAD, y, tableW, rowH);
              }

              // Row bottom border
              ctx.strokeStyle = "#e2e8f0";
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(CPAD, y + rowH);
              ctx.lineTo(CPAD + tableW, y + rowH);
              ctx.stroke();

              // #
              ctx.fillStyle = "#64748b";
              ctx.textAlign = "center";
              ctx.font = '700 14px "Be Vietnam Pro", system-ui, sans-serif';
              ctx.fillText(String(idx + 1), CPAD + colNumW / 2, y + rowH / 2);

              // Tên
              ctx.fillStyle = "#0f172a";
              ctx.textAlign = "left";
              ctx.font = '700 15px "Be Vietnam Pro", system-ui, sans-serif';
              ctx.fillText(rec.name, CPAD + colNumW + 14, y + rowH / 2);

              // Class checkmarks
              var rx = CPAD + colNumW + colNameW;
              activeCols.forEach(function (col) {
                var isChecked = !!(rec.classes && rec.classes[col.slotId]);
                if (isChecked) {
                  classCounts[col.slotId] = (classCounts[col.slotId] || 0) + 1;
                  // Draw green checkmark vector
                  ctx.strokeStyle = "#16a34a";
                  ctx.lineWidth = 3;
                  ctx.lineCap = "round";
                  ctx.lineJoin = "round";
                  ctx.beginPath();
                  ctx.moveTo(rx + classColW / 2 - 7, y + rowH / 2);
                  ctx.lineTo(rx + classColW / 2 - 2, y + rowH / 2 + 5);
                  ctx.lineTo(rx + classColW / 2 + 7, y + rowH / 2 - 5);
                  ctx.stroke();
                } else {
                  ctx.fillStyle = "#cbd5e1";
                  ctx.textAlign = "center";
                  ctx.font = '600 14px "Be Vietnam Pro", system-ui, sans-serif';
                  ctx.fillText("—", rx + classColW / 2, y + rowH / 2);
                }
                rx += classColW;
              });

              // Paid badge
              if (rec.paid) {
                var bW = 88, bH = 26;
                var bX = rx + (colPayW - bW) / 2;
                var bY = y + (rowH - bH) / 2;
                ctx.fillStyle = "#dcfce7";
                rr(ctx, bX, bY, bW, bH, 13);
                ctx.fill();
                ctx.strokeStyle = "#86efac";
                ctx.lineWidth = 1;
                ctx.stroke();
                ctx.fillStyle = "#15803d";
                ctx.textAlign = "center";
                ctx.font = '800 12px "Be Vietnam Pro", system-ui, sans-serif';
                ctx.fillText("✓ Đã đóng", rx + colPayW / 2, y + rowH / 2);
              } else {
                var bW = 88, bH = 26;
                var bX = rx + (colPayW - bW) / 2;
                var bY = y + (rowH - bH) / 2;
                ctx.fillStyle = "#f1f5f9";
                rr(ctx, bX, bY, bW, bH, 13);
                ctx.fill();
                ctx.strokeStyle = "#cbd5e1";
                ctx.lineWidth = 1;
                ctx.stroke();
                ctx.fillStyle = "#64748b";
                ctx.textAlign = "center";
                ctx.font = '700 12px "Be Vietnam Pro", system-ui, sans-serif';
                ctx.fillText("Chưa đóng", rx + colPayW / 2, y + rowH / 2);
              }

              y += rowH;
            });

            // Summary box
            y += 18;
            if (multiClassCount > 0) {
              ctx.fillStyle = "#fef08a";
              rr(ctx, CPAD, y - 8, 22, 16, 3);
              ctx.fill();
              ctx.strokeStyle = "#eab308";
              ctx.lineWidth = 1;
              ctx.stroke();

              ctx.fillStyle = "#475569";
              ctx.textAlign = "left";
              ctx.font = '600 14px "Be Vietnam Pro", system-ui, sans-serif';
              ctx.fillText("= học cả hai lớp (" + multiClassCount + " người)", CPAD + 30, y);
              y += 26;
            }

            // Totals
            var cTotalsStr = activeCols.map(function (c) {
              return c.name + ": " + (classCounts[c.slotId] || 0) + " người";
            }).join("  •  ");
            var finalTotalsStr = (cTotalsStr ? cTotalsStr + "  •  " : "") + "Tổng: " + records.length + " người";

            ctx.fillStyle = "#000000";
            ctx.textAlign = "left";
            ctx.font = '800 16px "Be Vietnam Pro", system-ui, sans-serif';
            ctx.fillText(finalTotalsStr, CPAD, y);

            // Payment summary
            var paySummaryStr = "💰 Đã đóng tiền: " + paidCount + "/" + records.length + " người" +
              (records.length > paidCount ? "  •  Chưa đóng: " + (records.length - paidCount) + " người" : " (100%)");
            ctx.fillStyle = "#0a3590";
            ctx.font = '700 15px "Be Vietnam Pro", system-ui, sans-serif';
            ctx.fillText(paySummaryStr, CPAD, y + 26);

            // Trigger download
            var dlName = "danh-sach-dang-ky-lop-" + doc.weekStart + "-thu-" + (selectedAttDay + 2) + ".png";
            downloadCanvasPng(cv, dlName, "Đã xuất ảnh danh sách điểm danh thành công!", done);
          } catch (err) {
            showNotice("Lỗi khi xuất ảnh: " + (err.message || err));
            done();
          }
        });
      }

      // =====================================================================
      // Toolbar wiring + init
      // =====================================================================
      var confirmReset = false, resetTimer = null;
      document.getElementById("btnPrevWeek").addEventListener("click", function () {
        updateDoc(function (d) { d.weekStart = shiftWeek(d.weekStart, -1); });
      });
      document.getElementById("btnNextWeek").addEventListener("click", function () {
        updateDoc(function (d) { d.weekStart = shiftWeek(d.weekStart, 1); });
      });
      weekDateEl.addEventListener("change", function () {
        if (weekDateEl.value) {
          var v = weekDateEl.value;
          updateDoc(function (d) { d.weekStart = mondayOf(v); });
        }
      });
      document.getElementById("tabBtnSchedule").addEventListener("click", function () { switchTab("poster"); });
      document.getElementById("tabBtnAttendance").addEventListener("click", function () { switchTab("attendance"); });
      document.getElementById("btnSmartSchedule").addEventListener("click", openSmartScheduleModal);
      document.getElementById("btnSlots").addEventListener("click", openSlots);
      document.getElementById("btnInfo").addEventListener("click", openInfo);
      document.getElementById("btnQr").addEventListener("click", openQrModal);
      document.getElementById("btnShare").addEventListener("click", openShareModal);
      document.getElementById("btnExport").addEventListener("click", exportPng);
      var btnReset = document.getElementById("btnReset");
      btnReset.addEventListener("click", function () {
        if (!confirmReset) {
          confirmReset = true;
          btnReset.textContent = "Nhấn lại để khôi phục mẫu";
          btnReset.classList.add("danger");
          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(function () {
            confirmReset = false;
            btnReset.textContent = "Khôi phục lịch mẫu";
            btnReset.classList.remove("danger");
          }, 3000);
          return;
        }
        confirmReset = false;
        btnReset.textContent = "Khôi phục lịch mẫu";
        btnReset.classList.remove("danger");
        doc = defaultDoc();
        render();
        scheduleSave();
        showNotice("Đã khôi phục lịch mẫu tuần 26-OCT → 01-NOV.");
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeModal();
      });

      doc = loadInitial();
      render();
      if (loadedFromShare) {
        showNotice("🔗 Đang mở lịch được chia sẻ! Mọi chỉnh sửa sẽ lưu riêng trên máy của bạn.");
      }
      window.addEventListener("hashchange", function () {
        var mHash = (window.location.hash || "").match(/(?:^|[#&])s=([A-Za-z0-9\-_]+)/);
        if (mHash) {
          var dec = decodeSharePayload(mHash[1], doc);
          if (dec) {
            loadedFromShare = true;
            doc = dec;
            render();
            showNotice("🔗 Đã mở lịch từ link chia sẻ!");
          }
        }
      });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { updateScale(); });
      }
      window.setTimeout(updateScale, 300);
