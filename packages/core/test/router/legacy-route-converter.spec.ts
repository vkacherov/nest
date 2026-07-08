import { expect } from 'chai';
import * as sinon from 'sinon';
import { LegacyRouteConverter } from '../../router/legacy-route-converter';

describe('LegacyRouteConverter', () => {
  describe('tryConvert', () => {
    it('should convert trailing wildcard to named parameter', () => {
      expect(LegacyRouteConverter.tryConvert('/users/*')).to.equal(
        '/users/{*path}',
      );
    });

    it('should convert (.*) wildcard to named parameter', () => {
      expect(LegacyRouteConverter.tryConvert('/users/(.*)')).to.equal(
        '/users/{*path}',
      );
    });

    it('should not log when logs option is false', () => {
      const printWarningSpy = sinon.spy(LegacyRouteConverter, 'printWarning');

      LegacyRouteConverter.tryConvert('/users/*', { logs: false });

      expect(printWarningSpy.called).to.be.false;
      printWarningSpy.restore();
    });

    it('should log when logs option is enabled', () => {
      const printWarningSpy = sinon.spy(LegacyRouteConverter, 'printWarning');

      LegacyRouteConverter.tryConvert('/users/*');

      expect(printWarningSpy.calledOnce).to.be.true;
      expect(printWarningSpy.calledWith('/users/*')).to.be.true;
      printWarningSpy.restore();
    });

    it('should not log for root wildcard routes', () => {
      const printWarningSpy = sinon.spy(LegacyRouteConverter, 'printWarning');

      LegacyRouteConverter.tryConvert('/*');
      LegacyRouteConverter.tryConvert('/(.*)');

      expect(printWarningSpy.called).to.be.false;
      printWarningSpy.restore();
    });
  });

  describe('printWarning', () => {
    it('should include setGlobalPrefix guidance in the warning message', () => {
      const warnSpy = sinon.spy((LegacyRouteConverter as any).logger, 'warn');

      LegacyRouteConverter.printWarning('/v1/*');

      expect(warnSpy.calledOnce).to.be.true;
      expect(warnSpy.firstCall.firstArg).to.include(
        'Unsupported route path: "/v1/*"',
      );
      expect(warnSpy.firstCall.firstArg).to.include('setGlobalPrefix()');
      expect(warnSpy.firstCall.firstArg).to.include("forRoutes('*')");
      expect(warnSpy.firstCall.firstArg).to.include(
        'Attempting to auto-convert...',
      );

      warnSpy.restore();
    });
  });

  describe('printError', () => {
    it('should include setGlobalPrefix guidance in the error message', () => {
      const errorSpy = sinon.spy((LegacyRouteConverter as any).logger, 'error');

      LegacyRouteConverter.printError('/v1/*');

      expect(errorSpy.calledOnce).to.be.true;
      expect(errorSpy.firstCall.firstArg).to.include(
        'Unsupported route path: "/v1/*"',
      );
      expect(errorSpy.firstCall.firstArg).to.include('setGlobalPrefix()');
      expect(errorSpy.firstCall.firstArg).to.include("forRoutes('*')");
      expect(errorSpy.firstCall.firstArg).to.not.include(
        'Attempting to auto-convert...',
      );

      errorSpy.restore();
    });
  });
});
